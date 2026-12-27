/* Does the app work with no phone service? Run after `node build-site.mjs`.
   Usage: node scripts/check-offline.js
   It runs the real sw.js against a small stand-in for the browser's cache and network:
   one visit with a signal, then no network, a network that never answers, and a site that is down.
   Every file that the pages load must still come back whole. Then it installs a newer version and checks
   that the phone shows the new content and has dropped the old copy.
   It isn't a real phone, so also try airplane mode by hand after a change to sw.js. */
const fs=require('fs'),vm=require('vm'),path=require('path');
const dir=path.join(__dirname,'..','dist'), ORIGIN='https://tk.jcady.org';
class Res{constructor(b,o={}){this.b=b;this.status=o.status??200;this.type=o.type||'basic';}get ok(){return this.status>=200&&this.status<300}clone(){return new Res(this.b,this)}static error(){return new Res(null,{status:0,type:'error'})}}
class Req{constructor(u,o={}){this.url=new URL(u,ORIGIN+'/').href;this.method=o.method||'GET';this.mode=o.mode||'no-cors';}}
const store=new Map();
const key=(r,ig)=>{const u=new URL(typeof r==='string'?r:r.url,ORIGIN+'/');if(ig)u.search='';u.hash='';return u.href};
const mk=()=>{const m=new Map();return{m,put:async(r,s)=>{m.set(key(r),s)},addAll:async l=>{for(const u of l){const r=await net(new Req(u));if(!r.ok)throw Error('install fails on '+u);m.set(key(new Req(u)),r)}}}};
const caches={open:async n=>{if(!store.has(n))store.set(n,mk());return store.get(n)},keys:async()=>[...store.keys()],delete:async n=>store.delete(n),
 match:async(r,o={})=>{for(const c of store.values())for(const[k,v]of c.m)if((o.ignoreSearch?key(k,1):k)===key(r,o.ignoreSearch))return v.clone()}};
let mode='online',site=dir;
async function net(r){r=typeof r==='string'?new Req(r):r;if(mode==='offline')throw TypeError('no network');if(mode==='slow')return new Promise(()=>{});if(mode==='500')return new Res('server error',{status:503});
 const u=new URL(r.url);if(u.origin!==ORIGIN)return new Res('font',{type:'opaque',status:0});
 let p=decodeURIComponent(u.pathname);if(p==='/')p='/index.html';const f=path.join(site,p);return fs.existsSync(f)&&fs.statSync(f).isFile()?new Res(fs.readFileSync(f,'latin1')):new Res('nf',{status:404})}
function boot(src){const h={};const self={location:{origin:ORIGIN},addEventListener:(t,f)=>h[t]=f,skipWaiting:async()=>{},clients:{claim:async()=>{}}};
 const c={self,caches,fetch:net,URL,Response:Res,Promise,setTimeout:(f,ms,...a)=>setTimeout(f,Math.min(ms,30),...a),console};vm.createContext(c);vm.runInContext(src,c);
 return{fire:async t=>{let p;h[t]({waitUntil:x=>p=x});await p},get:async r=>{let p;h.fetch({request:r,respondWith:x=>p=x});return p}}}
(async()=>{
 const src=fs.readFileSync(path.join(dir,'sw.js'),'utf8');let bad=0;let n=0;const ck=(name,ok)=>{n++;if(!ok){bad++;console.error('  - '+name)}};
 // every file index.html and contribute.html load
 const need=new Set(['/','/index.html','/contribute.html']);
 for(const p of['index.html','contribute.html'])for(const m of fs.readFileSync(path.join(dir,p),'utf8').matchAll(/(?:src|href)="([^"#:]+?)(?:#[^"]*)?"/g))if(fs.existsSync(path.join(dir,m[1])))need.add('/'+m[1]);
 let sw=boot(src);await sw.fire('install');await sw.fire('activate');
 for(const m of['offline','slow','500']){mode=m;for(const u of need){const nav=/\.html$|\/$/.test(u);let r;try{r=await sw.get(new Req(u,{mode:nav?'navigate':'no-cors'}))}catch(e){r=null}
  const want=fs.readFileSync(path.join(dir,u==='/'?'index.html':u),'latin1');ck(`${m}: ${u}`,r&&r.ok&&r.b===want)}
  const d=await sw.get(new Req('/index.html?utm=x',{mode:'navigate'})).catch(()=>null);ck(`${m}: address with ?extra`,d&&d.ok);const o=await sw.get(new Req('/some/old/link',{mode:'navigate'})).catch(()=>null);ck(`${m}: unknown page falls back to the app`,o&&o.ok)}
 // returning visitor: new version installed, old caches gone, then offline
 mode='online';const src2=src.replace(/tk-v\d+/,'tk-v9999');site=path.join(require('os').tmpdir(),'tk-offline-check');fs.rmSync(site,{recursive:true,force:true});fs.cpSync(dir,site,{recursive:true});fs.appendFileSync(path.join(site,'data/physical.js'),'\n//NEW');
 // the old worker keeps running while the new files are visited
 await sw.get(new Req('/data/physical.js'));sw=boot(src2);await sw.fire('install');await sw.fire('activate');
 ck('update: old caches deleted',(await caches.keys()).every(k=>k.includes('9999')));mode='offline';const r=await sw.get(new Req('/data/physical.js'));ck('update: new content offline',r.b.endsWith('//NEW'));
 console.log(bad?`FAIL: ${bad} of ${n} offline checks`:`OK: ${n} offline checks (${need.size} files with no network, a silent network, and a site that is down, then an update).`);process.exitCode=bad?1:0})();
