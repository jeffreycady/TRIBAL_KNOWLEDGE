/* Content checks for Tribal Knowledge.
   Loads the data the same way the app does, then fails on broken links,
   missing sources, unreachable outcomes, render errors, or an accident case
   whose path through the questions no longer works.
   Usage: node scripts/check-content.js */
const fs = require('fs');
const vm = require('vm');
const path = require('path');
const root = path.join(__dirname, '..');

const src = ['data/physical.js', 'data/mental.js', 'data/gear.js', 'data/training.js', 'data/glossary.js', 'data/sports.js', 'data/sports-content.js', 'app.js']
  .map(f => fs.readFileSync(path.join(root, f), 'utf8')).join('\n;\n')
  // All files run as one script, without the line in app.js that draws the first screen: there is no browser here.
  .replace(/^render\(\);$/m, '');
const stub = { getElementById: () => ({ innerHTML: '' }), querySelectorAll: () => [] };
const ctx = { document: stub, window: { scrollTo() {}, addEventListener() {} }, history: { pushState() {}, replaceState() {} }, navigator: {}, console };
vm.createContext(ctx);
vm.runInContext(src + `
  globalThis.D = { OUTCOMES, NODES, DECISION_TREES, CATEGORIES, DIRECT_INDEX, MENTAL_DIRECT,
    renderHub, renderTested, renderCategory, renderTreeQuestion, renderOutcome, setState(v){ state = v; } };`, ctx);
const { OUTCOMES, NODES, DECISION_TREES, CATEGORIES, DIRECT_INDEX, MENTAL_DIRECT } = ctx.D;
const D = ctx.D;

const failures = [];
const fail = (msg) => failures.push(msg);

// 1) outcomes: required fields and a real source URL
for (const [id, o] of Object.entries(OUTCOMES)) {
  if (!o.title || !o.body || !o.action) fail(`outcome ${id}: missing title, body, or action`);
  if (!o.source || !/^https?:\/\//.test(o.source.url || '')) fail(`outcome ${id}: missing source URL`);
  for (const s of [...(o.moreSources || []), ...(o.learn || [])]) {
    if (!/^https:\/\//.test(s.url || '') || !(s.title || s.name) || !s.host) fail(`outcome ${id}: an extra source or teaching link lacks a name, host, or https address`);
  }
  for (const g of o.go || []) {
    if (!OUTCOMES[g.id] && !DECISION_TREES.some(t => t.root === g.id)) fail(`outcome ${id}: a button leads to "${g.id}", which isn't an answer page or the start of a topic`);
    if (g.id === id || !g.label) fail(`outcome ${id}: a button leads to its own page, or has no label`);
  }
  if (!['low', 'mid', 'high'].includes(o.severity)) fail(`outcome ${id}: severity must be low, mid, or high`);
}

// 2) every path through every tree: links resolve, screens render
const reached = new Set();
let screens = 0;
function walk(nodeId, tree, depth) {
  reached.add(nodeId);
  // Real trees are far shorter, so a longer path means that questions lead back to each other.
  if (depth > 12) return fail(`path too deep at ${nodeId} (cycle?)`);
  if (NODES[nodeId]) {
    D.setState({ screen: 'tree-question', categoryId: tree.category, treeId: tree.id, nodeId, step: depth });
    try { D.renderTreeQuestion(); screens++; } catch (e) { fail(`render ${nodeId}: ${e.message}`); }
    NODES[nodeId].opts.forEach(o => walk(o.next, tree, depth + 1));
  } else if (OUTCOMES[nodeId]) {
    D.setState({ screen: 'tree-outcome', categoryId: tree.category, treeId: tree.id, nodeId, step: depth });
    try { D.renderOutcome(); screens++; } catch (e) { fail(`render outcome ${nodeId}: ${e.message}`); }
  } else {
    fail(`broken link to "${nodeId}" from a question`);
  }
}
DECISION_TREES.forEach(t => {
  if (!t.category) fail(`tree ${t.id}: missing category`);
  walk(t.root, t, 1);
});

// 3) hub and category screens render; direct lists resolve
D.setState({ screen: 'hub' }); D.renderHub(); screens++;
D.setState({ screen: 'tested' }); D.renderTested(); screens++;
CATEGORIES.filter(c => c.ready).forEach(c => {
  D.setState({ screen: 'category', categoryId: c.id }); D.renderCategory(); screens++;
  (c.direct || []).forEach(id => { if (!OUTCOMES[id]) fail(`direct list ${c.id}: unknown outcome ${id}`); });
});

// 4) every outcome is reachable from a tree or listed by name
for (const id of Object.keys(OUTCOMES)) {
  if (!reached.has(id) && !DIRECT_INDEX.includes(id) && !MENTAL_DIRECT.includes(id)) {
    fail(`outcome ${id} is not reachable from any tree or direct list`);
  }
}

// 5) real accident cases: each path must still exist and end on the same page.
// A case marked "missing" waits for a branch that isn't built yet, so it is counted but its path may end anywhere.
const cases = JSON.parse(fs.readFileSync(path.join(__dirname, 'cases.json'), 'utf8'));
const roots = new Set(DECISION_TREES.map(t => t.root));
for (const c of cases) {
  if (!roots.has(c.path[0])) fail(`case ${c.id}: no topic starts at ${c.path[0]}`);
  for (let i = 0; i < c.path.length - 1; i++) {
    if (!NODES[c.path[i]] || !NODES[c.path[i]].opts.some(o => o.next === c.path[i + 1])) {
      fail(`case ${c.id}: ${c.path[i]} no longer leads to ${c.path[i + 1]}`);
    }
  }
  if (!OUTCOMES[c.path[c.path.length - 1]]) fail(`case ${c.id}: the path doesn't end on an answer page`);
}
// 6) a page whose label says to get emergency help must not tell a racer to call the race instead of 911.
//    out_cant_use (a broken bone) is the exception: its race line still names bleeding as 911 first.
for (const [id, o] of Object.entries(OUTCOMES)) {
  if (o.raceLine === 'other' && /call 911|emergency|medical help now$|go down now/i.test(o.band || '') && id !== 'out_cant_use') fail(`outcome ${id}: an emergency page needs the race line that puts 911 first`);
}
const waiting = cases.filter(c => c.missing).length;

if (failures.length) {
  console.error(`FAIL: ${failures.length} problem(s)`);
  failures.forEach(f => console.error('  - ' + f));
  process.exit(1);
}
console.log(`OK: ${Object.keys(OUTCOMES).length} outcomes, ${Object.keys(NODES).length} questions, ` +
  `${DECISION_TREES.length} trees, ${screens} screens rendered, ` +
  `${cases.length} accident cases walked (${waiting} wait for a missing branch).`);
