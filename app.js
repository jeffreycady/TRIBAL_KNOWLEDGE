/* Tribal Knowledge app engine.
   Renders the decision trees defined in data/*.js. Content lives in data/;
   see contribute.html for how to suggest changes. */

// How it works: "state" says which screen shows and where the person is. render() draws that screen from scratch
// into #app, then attachEvents() wires the new buttons. A button carries data-nav (what it does) and data-id (which
// one). To add a screen: write a render function, list it in render(), and add its data-nav step in attachEvents().
// OUTCOMES, NODES, DECISION_TREES, GLOSSARY, SPORTS and the ..._DIRECT lists come from data/*.js, which index.html
// loads before this file.
const REPO_URL = 'https://github.com/jeffreycady/TRIBAL_KNOWLEDGE';

// "direct" is the category's "Already know what it is?" list. A category with ready:false shows as "Coming soon".
const CATEGORIES = [
  { id:'physical', name:'Physical & Medical', tone:'high', desc:'Injuries, illness, and in-the-moment medical situations.', ready:true,
    intro:"You don't need to know what it's called. Start with what you actually feel and where. A couple of questions gets you to the right answer.",
    direct: DIRECT_INDEX },
  { id:'mental', name:'Mental & Psychological', tone:'mid', desc:'Race-day nerves, low moments, quitting, motivation, and self-talk.', ready:true,
    intro:"Mental struggles are part of endurance sport, and many are treatable. These pages separate normal pressure from patterns that need more support.",
    direct: MENTAL_DIRECT },
  { id:'gear', name:'Gear & Logistics', tone:'low', desc:'Lost or overdue, cold and wet, storms, rivers, steep snow, fueling and heat, and pacing.', ready:true,
    intro:"Most gear problems are really planning problems. Find the situation you're in and the next step is clear.",
    direct: GEAR_DIRECT },
  { id:'training', name:'Training', tone:'low', desc:'Plateaus, tapering for a race, and running down or sleeping badly.', ready:true,
    intro:"Training problems usually come from too little change or too much load. These pages help you find which.",
    direct: TRAIN_DIRECT }
];

// screen: hub, glossary, tested, category, tree-question or tree-outcome. nodeId holds a question id or an outcome id.
// The chosen sport is kept in state.sport, set at the bottom of this file.
let state = { screen:'hub', categoryId:null, treeId:null, nodeId:null, step:1 };

function escapeHtml(s){
  return String(s==null?'':s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

function renderDisclaimer(){
  return `<div class="tk-disclaimer"><strong>Not medical advice.</strong> This is general information to help you think clearly in the moment, built from published sources. It is not a diagnosis and not a substitute for a real medical evaluation. When in doubt, or if anything is getting worse, seek qualified medical help.</div>`;
}

// The 988 crisis line stays on every mental health screen. Don't remove it.
function crisisLine(cat){
  if(!cat || cat.id !== 'mental') return '';
  return `<div class="tk-crisis"><strong>If you're thinking about hurting yourself:</strong> call or text 988 (US), or call 911 if you're in immediate danger. Outside the US, use your local emergency number.</div>`;
}

// Is a full copy of the app on this phone? The service worker (sw.js) saves one. "Saved" is only shown after
// every file it lists was found, because people may count on this where there is no signal.
function offlineHelp(){
  return `<details class="offline-help">
    <summary>Use it with no phone service: <span id="offline-status">checking&hellip;</span></summary>
    <ol>
      <li>At home, open tk.jcady.org on the phone you will carry.</li>
      <li>Add it to your Home Screen. iPhone: tap Share, then Add to Home Screen. Android: open the browser menu, then Install app or Add to Home screen.</li>
      <li>Open it once from the new icon while you still have a signal. Wait until the line above says it is saved.</li>
      <li>Test it: switch on airplane mode, close the app, and open it again.</li>
      <li>Open it again with a signal in the week before each trip. You get the newest pages, and the phone is less likely to clear them.</li>
    </ol>
    <p>With no signal, every question and answer works. Source links, videos, and Suggest an update don't. The app can't call for help. For that you need a phone signal or a satellite device.</p>
  </details>`;
}

async function checkOffline(){
  let text = "this browser can't save it";
  try {
    if('serviceWorker' in navigator && 'caches' in window){
      const wanted = ['index.html','styles.css','app.js','theme.js','data/physical.js','data/mental.js','data/gear.js','data/training.js','data/sports-content.js','data/glossary.js','data/sports.js'];
      const found = await Promise.all(wanted.map(f => caches.match(new URL(f, location.href).href, { ignoreSearch:true })));
      const reg = await navigator.serviceWorker.getRegistration();
      text = found.every(Boolean) && reg && reg.active ? 'saved on this phone' : 'not saved yet. Keep this page open with a signal';
    }
  } catch(e) { text = "couldn't check"; }
  const el = document.getElementById('offline-status');
  if(el) el.textContent = text;
}

function footer(){
  return `<div class="tk-footer">Tribal Knowledge · © 2026 <a href="https://jcady.org" target="_blank" rel="noopener">JCady LLC</a> · works offline, nothing you enter is stored or sent anywhere · <button type="button" class="foot-link" data-nav="tested">How it's tested</button> · <a href="contribute.html">Suggest an update</a></div>`;
}

function glossaryList(q){
  const needle = (q || '').trim().toLowerCase();
  // Rank matches: term starts with the query, then term contains it, then an alias, then the meaning.
  const score = (g) => {
    if(!needle) return 0;
    const term = g.term.toLowerCase();
    if(term.startsWith(needle)) return 0;
    if(term.split(/[\s()\/-]+/).some(w => w.startsWith(needle))) return 1;
    if(term.includes(needle)) return 2;
    if(g.aliases.some(a => a.toLowerCase().includes(needle))) return 3;
    if(g.def.toLowerCase().includes(needle)) return 4;
    return -1;
  };
  const items = GLOSSARY
    .filter(g => appliesTo(g, state.sport))
    .map(g => ({ g, s: score(g) }))
    .filter(x => x.s >= 0)
    .sort((a, b) => a.s - b.s || a.g.term.localeCompare(b.g.term))
    .map(x => x.g);
  if(!items.length) return `<p class="gloss-empty">No match. Try a shorter word, or <a href="contribute.html">suggest the term</a>.</p>`;
  const count = `<p class="gloss-count">${items.length} ${items.length === 1 ? 'term' : 'terms'}${needle ? ' matching &ldquo;' + escapeHtml(q.trim()) + '&rdquo;' : ''}</p>`;
  return count + items.map(g => `
    <div class="gloss-item">
      <h4>${escapeHtml(g.term)}${g.kind === 'community' ? ' <span class="gloss-kind">Community usage</span>' : ''}</h4>
      <p>${escapeHtml(g.def)}</p>
      <p class="gloss-sports">Applies to: ${g.sports.map(id => escapeHtml((SPORTS.find(x => x.id === id) || {name:id}).name)).join(', ')}</p>
    </div>`).join('');
}

function renderHub(){
  return `
  <div class="tk-hero">
    <div class="wrap">
      <div class="tk-eyebrow">TRIBAL KNOWLEDGE</div>
      <h1>Problems endurance athletes actually run into</h1>
      <p>The knowledge that keeps people safe in this sport already exists. It's just scattered across forums, buried in a coach's head, or something people only learn by getting hurt once. This puts it in one place, sourced and organized.</p>
      <div class="sport-pick">
        <label for="sport-select">Sport</label>
        <select id="sport-select">
          ${SPORTS.map(sp => sp.status === 'live'
            ? `<option value="${sp.id}" ${sp.id === state.sport ? 'selected' : ''}>${escapeHtml(sp.name)}</option>`
            : `<option value="${sp.id}" disabled>${escapeHtml(sp.name)} (coming soon)</option>`).join('')}
        </select>
      </div>
      ${renderDisclaimer()}
    </div>
  </div>
  <div class="tk-body">
    <div class="wrap">
      <button type="button" class="tk-btn block urgent" data-nav="direct" data-cat="physical" data-id="out_emergency">Someone collapsed, won't wake up, or is confused</button>
      <div class="tk-section-title">Pick a category</div>
      <div class="tk-section-sub">Not sure? Start with Physical &amp; Medical.</div>
      <div class="cat-grid">
        ${CATEGORIES.map(c => `
          <div class="cat-card tone-${c.tone} ${c.ready?'':'disabled'}" ${c.ready?`data-nav="category" data-id="${c.id}"`:''}>
            <h3>${escapeHtml(c.name)}</h3>
            <p>${escapeHtml(c.desc)}</p>
            <span class="tag">${c.ready ? 'Browse &rarr;' : 'Coming soon'}</span>
          </div>
        `).join('')}
        <div class="cat-card tone-low" data-nav="glossary">
          <h3>Glossary</h3>
          <p>Ultra and running words, explained. Search by term or by what it means.</p>
          <span class="tag">Search &rarr;</span>
        </div>
      </div>
      ${offlineHelp()}
      <div class="tk-section-sub">We try these answers on real accident reports. <button type="button" class="foot-link" data-nav="tested">How it's tested &rarr;</button></div>
      <div class="tk-section-sub">Know something that should be here? <a href="contribute.html">Suggest an update &rarr;</a></div>
      </div>
    </div>
  </div>
  ${footer()}`;
}

// The short, plain version of docs/METHODOLOGY.md. After each new test, change the date and the numbers in both places.
const TEST_RESULTS = { date:'January 1, 2027', sealed:{ all:20, helped:12, partly:6, missed:2 }, known:{ all:77, helped:65, partly:7, missed:0, none:5 } };

function renderTested(){
  const { date, sealed, known } = TEST_RESULTS;
  return `
  <div class="tk-hero" style="padding:32px 0 28px;">
    <div class="wrap">
      <button class="back-link" data-nav="hub" style="color:var(--dim);">&larr; All categories</button>
      <div class="tk-eyebrow">ABOUT</div>
      <h1 style="font-size:clamp(26px,4.5vw,38px);">How it's tested</h1>
      <p style="font-size:14.5px;max-width:58ch;margin-top:10px;">We take reports of real accidents and illnesses, and check where this app would have sent the person.</p>
    </div>
  </div>
  <div class="tk-body">
    <div class="wrap tested">
      <h3>What we do</h3>
      <ol>
        <li>We pick published reports: medical case reports, rescue reports, and news. We leave out names, home towns, and exact ages.</li>
        <li>We write down only what the people there could see, feel, or know at that moment. We leave out what it turned out to be.</li>
        <li>A reader starts at the list of topics with only those facts, and taps the answers that fit best.</li>
        <li>The page at the end is compared with the full report. Would it have led to the right step in time? It is marked helped, partly, missed, or nothing an app says could have helped.</li>
        <li>When a page doesn't help, we rework it or add what is missing. Then we walk the earlier reports again.</li>
      </ol>
      <h3>The reports we keep hidden</h3>
      <p>A page does better on a report that it was written from. So one set of reports is kept away from whoever writes the pages. When a page is changed because of a hidden report, that report is taken out and a new one goes in.</p>
      <h3>Results on ${date}</h3>
      <ul>
        <li><strong>${sealed.all} hidden reports:</strong> helped in ${sealed.helped}, partly in ${sealed.partly}, missed ${sealed.missed}.</li>
        <li><strong>${known.all} reports that the writers knew:</strong> helped in ${known.helped}, partly in ${known.partly}, missed ${known.missed}. In ${known.none}, nothing an app says could have helped.</li>
      </ul>
      <p>The hidden reports say more about how the app does on something new.</p>
      <h3>What this doesn't show</h3>
      <ul>
        <li>It shows how the app did on these reports only. Yours can be different.</li>
        <li>No doctor has checked these pages yet. The readers are AI, not medical staff.</li>
        <li>Nobody was followed in real life. A reader at a desk isn't a tired person on a trail.</li>
      </ul>
      <p>If something feels wrong or gets worse, get medical help, whatever a page here says.</p>
      <p>With a signal: <a href="${REPO_URL}/blob/main/docs/METHODOLOGY.md" target="_blank" rel="noopener">read the full method</a>.</p>
    </div>
  </div>
  ${footer()}`;
}

function renderGlossary(){
  return `
  <div class="tk-hero" style="padding:32px 0 28px;">
    <div class="wrap">
      <button class="back-link" data-nav="hub" style="color:var(--dim);">&larr; All categories</button>
      <div class="tk-eyebrow">REFERENCE</div>
      <h1 style="font-size:clamp(26px,4.5vw,38px);">Glossary</h1>
      <p style="font-size:14.5px;max-width:58ch;margin-top:10px;">Ultra and running words, explained. Search by term, or by a word in the meaning.</p>
    </div>
  </div>
  <div class="tk-body">
    <div class="wrap">
      <p class="gloss-scope">Showing terms for <strong>${escapeHtml((SPORTS.find(x => x.id === state.sport) || {name:'Ultra running'}).name)}</strong>. Change the sport on the home page.</p>
      <input class="gloss-search" id="gloss-q" type="search" placeholder="Search, like bonk, DFL, or cutoff" aria-label="Search the glossary" autocomplete="off">
      <div id="gloss-list" class="gloss-list">${glossaryList('')}</div>
    </div>
  </div>
  ${footer()}`;
}

// A tree or outcome shows only if it fits the chosen sport: appliesTo() in data/sports.js.
function renderCategory(){
  const cat = CATEGORIES.find(c => c.id === state.categoryId);
  const trees = DECISION_TREES.filter(t => t.category === cat.id && appliesTo(t, state.sport));
  const direct = (cat.direct || []).filter(id => OUTCOMES[id] && appliesTo(OUTCOMES[id], state.sport));
  return `
  <div class="tk-hero" style="padding:32px 0 28px;">
    <div class="wrap">
      <button class="back-link" data-nav="hub" style="color:var(--dim);">&larr; All categories</button>
      <div class="tk-eyebrow">${escapeHtml(cat.name).toUpperCase()}</div>
      <h1 style="font-size:clamp(26px,4.5vw,38px);">${escapeHtml(cat.name)}</h1>
      <p style="font-size:14.5px;max-width:58ch;margin-top:10px;">${escapeHtml(cat.intro)}</p>
    </div>
  </div>
  <div class="tk-body">
    <div class="wrap">
      ${crisisLine(cat)}
      <div class="tk-section-title">What are you noticing?</div>
      <div class="tk-section-sub">Pick whichever's closest. A plain description is enough to start.</div>
      <ul class="tree-list">
        ${trees.map(t => `
          <li class="tree-item" data-nav="tree-start" data-id="${t.id}">
            <div><h4>${escapeHtml(t.title)}</h4><p>${escapeHtml(t.blurb)}</p></div>
            <span class="arrow">Start &rarr;</span>
          </li>`).join('')}
      </ul>
      <div style="margin-top:36px;">
        <div class="tk-section-title">Already know what it is?</div>
        <div class="tk-section-sub">Jump straight to it.</div>
        <ul class="simple-list">
          ${direct.map(id => `
            <li class="simple-item" data-nav="direct" data-id="${id}">
              <div><h4>${escapeHtml(OUTCOMES[id].title)}</h4></div>
              <span class="arrow">View &rarr;</span>
            </li>`).join('')}
        </ul>
      </div>
    </div>
  </div>
  ${footer()}`;
}

function renderTreeQuestion(){
  const tree = DECISION_TREES.find(t => t.id === state.treeId);
  const cat = CATEGORIES.find(c => c.id === tree.category);
  const node = NODES[state.nodeId];
  return `
  <div class="tk-body" style="padding-top:32px;">
    <div class="wrap">
      <button class="back-link" data-nav="category" data-id="${cat.id}">&larr; ${escapeHtml(cat.name)}</button>
      ${crisisLine(cat)}
      <div class="q-card">
        <div class="q-progress">${escapeHtml(tree.title).toUpperCase()} &middot; STEP ${state.step}</div>
        <p class="q-text">${escapeHtml(node.text)}</p>
        ${node.list ? `<ul class="q-list">${node.list.map(x => `<li>${escapeHtml(x)}</li>`).join('')}</ul>` : ''}
        <div class="q-opts">
          ${node.opts.map((o,i) => `<button type="button" class="q-opt" data-nav="answer" data-idx="${i}">${escapeHtml(o.label)}</button>`).join('')}
        </div>
      </div>
    </div>
  </div>
  ${footer()}`;
}

// Plain steps get numbers. A step written as {when, do} is one of several cases, not a step in a row:
// it gets a bullet, with the case in bold, so that people can find the line that matches.
// "unordered" on an answer gives plain bullets, for tips and warnings that have no order.
function stepsHtml(steps, unordered){
  const cases = unordered || steps.some(x => x.when);
  const items = steps.map(x => `<li>${x.when ? `<strong>${escapeHtml(x.when)}</strong> ${escapeHtml(x.do)}` : escapeHtml(x)}</li>`).join('');
  return cases ? `<ul class="steps">${items}</ul>` : `<ol class="steps">${items}</ol>`;
}

// The answer page. It is reached through a tree, or straight from a category's list (then treeId is empty).
function renderOutcome(){
  const outcome = OUTCOMES[state.nodeId];
  const tree = state.treeId ? DECISION_TREES.find(t => t.id === state.treeId) : null;
  const cat = CATEGORIES.find(c => c.id === (tree ? tree.category : state.categoryId));
  const band = outcome.band || (outcome.severity === 'high' ? 'Seek medical attention' : outcome.severity === 'mid' ? 'Caution — monitor closely' : 'Generally manageable');
  const level = { low:1, mid:2, high:3 }[outcome.severity] || 1;
  const signsPart = outcome.symptoms ? `<h5>What it typically feels like</h5><p>${escapeHtml(outcome.symptoms)}</p>` : '';
  const whyPart = `<h5>What's likely going on</h5><p>${escapeHtml(outcome.body)}</p>`;
  const actionHtml = `<div class="action-box"><h5>Do this now</h5><p>${escapeHtml(outcome.action)}</p>${outcome.raceLine ? `<p class="race-line"><strong>In a race:</strong> ${escapeHtml((outcome.raceNote || '') + RACE_LINES[outcome.raceLine])}</p>` : ''}</div>`;
  const stepsPart = outcome.steps ? `<h5>${escapeHtml(outcome.stepsTitle || (outcome.unordered ? 'What to know and do' : 'Step by step'))}</h5>${stepsHtml(outcome.steps, outcome.unordered)}` : '';
  // Buttons to other pages that may fit better, or also fit.
  const goPart = outcome.go ? `<h5>${escapeHtml(outcome.goTitle || 'Does one of these fit? Tap it')}</h5><div class="q-opts go-opts">${outcome.go.map(g => `<button type="button" class="q-opt" data-nav="go" data-id="${escapeHtml(g.id)}">${escapeHtml(g.label)}</button>`).join('')}</div>` : '';
  // In an emergency, what to do comes first. The signs and the reasons can wait.
  const bars = [1,2,3].map(i => `<span class="${i <= level ? 'on-' + outcome.severity : ''}"></span>`).join('');
  return `
  <div class="wrap tk-body" style="padding-top:18px;">
    ${state.from && OUTCOMES[state.from.nodeId] ? `<button class="back-link" data-nav="back">&larr; Back to: ${escapeHtml(OUTCOMES[state.from.nodeId].title)}</button>` : `<button class="back-link" data-nav="category" data-id="${cat.id}">&larr; ${escapeHtml(cat.name)}</button>`}
    ${crisisLine(cat)}
    <div class="outcome-card">
      <div class="outcome-band ${outcome.severity}">${escapeHtml(band)}</div>
      <div class="outcome-severity" aria-label="Severity: ${escapeHtml(outcome.severity)}">${bars}</div>
      <div class="outcome-body">
        <div class="tk-eyebrow">${escapeHtml(cat.name)} &middot; likely cause</div>
        <h2>${escapeHtml(outcome.title)}</h2>
        ${outcome.severity === 'high' ? actionHtml + stepsPart + goPart + signsPart + whyPart : signsPart + whyPart + actionHtml + stepsPart + goPart}
        ${outcome.diagram ? `<figure class="diagram">${outcome.diagram}</figure>` : ''}
        ${outcome.prerace ? `<div class="uera-box">
          <h5>Racing soon?</h5>
          <p>Before race day, check your readiness across the whole plan with the Ultra Event Readiness &amp; Risk Assessment (UERA), built by Jeff Cady.</p>
          <a class="tk-btn small" href="https://uera.jcady.org" target="_blank" rel="noopener">Take UERA</a>
        </div>` : ''}
        ${outcome.prevention ? `<h5>Prevention</h5><p>${escapeHtml(outcome.prevention)}</p>` : ''}
        <div class="source-line">Source: <a href="${escapeHtml(outcome.source.url)}" target="_blank" rel="noopener">${escapeHtml(outcome.source.title)}</a> &mdash; ${escapeHtml(outcome.source.host)}${(outcome.moreSources || []).map(s => `<br>Also: <a href="${escapeHtml(s.url)}" target="_blank" rel="noopener">${escapeHtml(s.title)}</a> &mdash; ${escapeHtml(s.host)}`).join('')}${outcome.strength ? `<br><strong>How strong is this?</strong> ${escapeHtml(outcome.strength)}` : ''}${outcome.checked ? `<br>Sources checked ${escapeHtml(outcome.checked)}` : ''}</div>
        ${outcome.learn ? `<div class="source-line"><strong>Learn how:</strong><ul class="link-list">${outcome.learn.map(l => `<li><a href="${escapeHtml(l.url)}" target="_blank" rel="noopener">${escapeHtml(l.name)}</a> &mdash; ${escapeHtml(l.host)}</li>`).join('')}</ul></div>` : ''}
        ${outcome.links ? `<div class="source-line"><strong>Where this applies:</strong><ul class="link-list">${outcome.links.map(l => `<li><a href="${escapeHtml(l.url)}" target="_blank" rel="noopener">${escapeHtml(l.name)}</a>${l.note ? ' &mdash; ' + escapeHtml(l.note) : ''}</li>`).join('')}</ul></div>` : ''}
      </div>
    </div>
    <div class="share-row">
      <button type="button" class="tk-btn ghost small" data-share="${escapeHtml(state.nodeId)}">Share with a training partner</button>
      <span class="share-status" role="status" aria-live="polite"></span>
    </div>
    <div class="outcome-report">
      <h5>Something off on this page?</h5>
      <p>Suggest a correction or a better source. Edits go through GitHub and a maintainer reviews them.</p>
      <a class="tk-btn ghost block" href="contribute.html#${escapeHtml(state.nodeId)}">Suggest a change</a>
    </div>
    <div class="tk-nav">
      ${tree ? `<button type="button" class="tk-btn ghost small" data-nav="tree-start" data-id="${tree.id}">Start over</button>` : ''}
      <button type="button" class="tk-btn small" data-nav="category" data-id="${cat.id}">All ${escapeHtml(cat.name)} topics</button>
    </div>
  </div>
  ${footer()}`;
}

function shareText(outcome){
  const site = 'https://tk.jcady.org';
  const first = (outcome.action || '').split(/(?<=\.)\s/)[0];
  return `${outcome.title}\n\nDo this now: ${first}\n\nGeneral information, not medical advice. Source: ${outcome.source.title}\n${site}`;
}

function setShareStatus(msg){
  const el = document.querySelector('.share-status');
  if(el) el.textContent = msg;
}

// The phone's own share sheet where there is one. Otherwise, or if that fails, copy the text.
async function shareOutcome(id){
  const outcome = OUTCOMES[id];
  if(!outcome) return;
  const text = shareText(outcome);
  if(navigator.share){
    try{ await navigator.share({ title:'Tribal Knowledge', text, url:'https://tk.jcady.org' }); return; }
    catch(e){ if(e && e.name === 'AbortError') return; }
  }
  try{
    await navigator.clipboard.writeText(text);
    setShareStatus('Copied. Paste it into a message.');
  }catch(e){
    setShareStatus('Could not copy. Select the text and copy it manually.');
  }
}

function attachEvents(){
  const sportSel = document.getElementById('sport-select');
  if(sportSel) sportSel.addEventListener('change', () => {
    state.sport = sportSel.value;
    saveSport(state.sport);
    render();
  });
  const glossQ = document.getElementById('gloss-q');
  if(glossQ) glossQ.addEventListener('input', () => {
    document.getElementById('gloss-list').innerHTML = glossaryList(glossQ.value);
  });
  document.querySelectorAll('[data-share]').forEach(el => {
    el.addEventListener('click', () => shareOutcome(el.dataset.share));
  });
  document.querySelectorAll('[data-nav]').forEach(el => {
    el.addEventListener('click', () => {
      const nav = el.dataset.nav;
      const keepSport = state.sport;
      if(nav === 'hub'){
        state = { screen:'hub', categoryId:null, treeId:null, nodeId:null, step:1 };
      }
      else if(nav === 'category'){
        state = { screen:'category', categoryId:el.dataset.id, treeId:null, nodeId:null, step:1 };
      }
      else if(nav === 'glossary'){
        state = { screen:'glossary', categoryId:null, treeId:null, nodeId:null, step:1 };
      }
      else if(nav === 'tested'){
        state = { screen:'tested', categoryId:null, treeId:null, nodeId:null, step:1 };
      }
      else if(nav === 'tree-start'){
        const tree = DECISION_TREES.find(t => t.id === el.dataset.id);
        state = { screen:'tree-question', categoryId:tree.category, treeId:tree.id, nodeId:tree.root, step:1 };
      }
      // An answer leads to another question or to an outcome. The id decides which: NODES holds only questions.
      else if(nav === 'answer'){
        const node = NODES[state.nodeId];
        const chosen = node.opts[parseInt(el.dataset.idx, 10)];
        state = { ...state, step:(state.step || 1) + 1, nodeId:chosen.next, screen:NODES[chosen.next] ? 'tree-question' : 'tree-outcome' };
      }
      else if(nav === 'direct'){
        state = { screen:'tree-outcome', categoryId:el.dataset.cat || state.categoryId, treeId:null, nodeId:el.dataset.id, step:1 };
      }
      // From an answer page to another one, or to the first question of a topic. "from" remembers the page before, for the link back.
      else if(nav === 'go'){
        const id = el.dataset.id;
        const home = CATEGORIES.find(c => (c.direct || []).includes(id));
        const { from, ...here } = state;
        const topic = NODES[id] && DECISION_TREES.find(t => t.root === id);
        state = topic
          ? { screen:'tree-question', categoryId:topic.category, treeId:topic.id, nodeId:id, step:1 }
          : { screen:'tree-outcome', categoryId:home ? home.id : state.categoryId, treeId:null, nodeId:id, step:1, from:here };
      }
      else if(nav === 'back'){
        state = { ...state.from };
      }
      state.sport = keepSport;
      remember();
      render();
    });
  });
}

// The phone's Back button goes one screen back, instead of closing the app.
function remember(replace){
  try { history[replace ? 'replaceState' : 'pushState']({ ...state }, ''); } catch(e) { /* some embedded browsers don't allow it */ }
}

function render(){
  const app = document.getElementById('app');
  const views = { hub:renderHub, glossary:renderGlossary, tested:renderTested, category:renderCategory, 'tree-question':renderTreeQuestion, 'tree-outcome':renderOutcome };
  // Everything is redrawn, so listeners are never left over from the last screen.
  app.innerHTML = views[state.screen]();
  window.scrollTo(0, 0);
  attachEvents();
  if(state.screen === 'hub') checkOffline();
}

state.sport = loadSport();
render();
remember(true);
window.addEventListener('popstate', e => {
  const screen = e.state && e.state.screen ? e.state : { screen:'hub', categoryId:null, treeId:null, nodeId:null, step:1 };
  // After an update of the app, an old page may be gone. Then show the start.
  const gone = screen.nodeId && !NODES[screen.nodeId] && !OUTCOMES[screen.nodeId];
  state = { ...(gone ? { screen:'hub', categoryId:null, treeId:null, nodeId:null, step:1 } : screen), sport:state.sport };
  render();
});

if('serviceWorker' in navigator){
  window.addEventListener('load', () => {
    // Look again once the first copy is saved, so that the line on the home screen is right without a reload.
    navigator.serviceWorker.ready.then(checkOffline);
    // An installed app may ask the browser to keep its copy when space runs low.
    if(window.matchMedia('(display-mode: standalone)').matches && navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
    navigator.serviceWorker.register('sw.js').catch(() => {
      // Service workers need http(s); file:// still works, just not installable or offline.
    });
  });
}
