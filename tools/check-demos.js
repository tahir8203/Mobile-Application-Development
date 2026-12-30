/* Checks assets/demos/lNN.js (phone demos) against the slides of lecture NN.
   Usage: node tools/check-demos.js NN      (or: node tools/check-demos.js all)
   Reports: keys that match no slide, slides that cannot take a demo, unknown ids in set/tap,
   unknown screens, unknown element kinds or properties, missing captions. */
const path = require('path'), fs = require('fs');
const plain = t => String(t || '').replace(/<\/?em>/g, '').replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (m, a, b) => b || a).trim();
const KINDS = ['text', 'title', 'button', 'input', 'image', 'box', 'list', 'progress', 'switch', 'check', 'spinner', 'chip', 'divider', 'row'];
const PROPS = ['t', 'ph', 'items', 'v', 'on', 'x', 'y', 'a', 's', 'r', 'hide', 'inv', 'hl', 'c', 'g'];
const EL_KEYS = PROPS.concat(['id', 'k', 'kids', 'al']);
const STEP_KEYS = ['cap', 'set', 'scr', 'bar', 'tap', 'toast', 'note', 'dialog', 'notif', 'log', 'dur'];
function check(n) {
  const pad = String(n).padStart(2, '0'), file = path.join(__dirname, '..', 'assets', 'demos', 'l' + pad + '.js');
  if (!fs.existsSync(file)) { console.log('Lecture ' + n + ': no demos file'); return 0; }
  let D = null, slides = null, errs = [];
  global.window = {};
  global.MAD = { demos: (k, m) => { D = m }, deck: (k, d) => { slides = d.slides } };
  delete require.cache[file]; require(file);
  const sf = path.join(__dirname, '..', 'assets', 'slides', 'l' + pad + '.js'); delete require.cache[sf]; require(sf);
  const byTitle = {}; slides.forEach(s => byTitle[plain(s.title || s.q)] = s);
  Object.keys(D).forEach(key => {
    const E = m => errs.push('[' + key + '] ' + m), o = D[key], s = byTitle[key];
    if (!s) return E('no slide has this exact title');
    const kind = s.kind || 'concept';
    if (kind === 'quiz' || kind === 'task' || kind === 'summary' || kind === 'try') E('slide kind "' + kind + '" cannot show a demo');
    if (kind === 'concept' && s.viz) E('slide already has an animation (viz:' + s.viz.type + '); pick another slide');
    const phones = o.phones || (o.phone ? [Object.assign({ id: 'P' }, o.phone)] : null);
    if (!phones || !phones.length) return E('needs phone:{…} or phones:[…]');
    if (phones.length > 2) E('at most 2 phones');
    const ids = phones.map(p => p.id), multi = !!o.phones;
    if (multi && ids.some(i => !i)) E('every phone in phones:[] needs an id');
    const els = {}, scrs = {};
    phones.forEach(p => {
      els[p.id] = {}; scrs[p.id] = ['main'].concat(Object.keys(p.screens || {}));
      const walk = list => (list || []).forEach(e => {
        if (!KINDS.includes(e.k || 'text')) E('phone ' + p.id + ': unknown element kind "' + e.k + '"');
        Object.keys(e).forEach(k => { if (!EL_KEYS.includes(k)) E('element ' + (e.id || '?') + ': unknown key "' + k + '"') });
        if (e.id) { if (els[p.id][e.id]) E('phone ' + p.id + ': duplicate id "' + e.id + '"'); els[p.id][e.id] = 1 }
        if (e.k === 'row') walk(e.kids);
      });
      walk(p.ui); Object.values(p.screens || {}).forEach(walk);
    });
    const split = k => { const d = String(k).indexOf('.'); return d > 0 && ids.includes(String(k).slice(0, d)) ? [String(k).slice(0, d), String(k).slice(d + 1)] : [ids[0], String(k)] };
    const per = v => (v && typeof v === 'object' && !Array.isArray(v) && Object.keys(v).some(k => ids.includes(k))) ? v : (v == null ? {} : { [ids[0]]: v });
    const steps = o.steps || [];
    if (steps.length < 3 || steps.length > 14) E('use 3–14 steps (has ' + steps.length + ')');
    steps.forEach((st, i) => {
      const S = m => E('step ' + (i + 1) + ': ' + m);
      Object.keys(st).forEach(k => { if (!STEP_KEYS.includes(k)) S('unknown key "' + k + '"') });
      if (!st.cap) S('missing cap'); else if (plain(st.cap).length > 220) S('cap too long (' + plain(st.cap).length + ' chars, max 220)');
      Object.keys(st.set || {}).forEach(k => {
        const [pid, id] = split(k);
        if (!els[pid] || !els[pid][id]) S('set: unknown element "' + k + '"');
        Object.keys(st.set[k] || {}).forEach(pk => { if (!PROPS.includes(pk)) S('set ' + k + ': unknown property "' + pk + '"') });
      });
      const sc = per(st.scr); Object.keys(sc).forEach(pid => { if (!scrs[pid] || !scrs[pid].includes(sc[pid])) S('scr: unknown screen "' + sc[pid] + '"') });
      [].concat(st.tap || []).forEach(t => {
        const m = String(t).match(/^(?:([^.]+)\.)?(!)?([^@]+)(@home)?$/); if (!m) return S('bad tap "' + t + '"');
        const pid = m[1] && ids.includes(m[1]) ? m[1] : ids[0], id = m[1] && !ids.includes(m[1]) ? m[1] + '.' + m[3] : m[3];
        if (m[2]) { const dl = per(st.dialog)[pid]; if (!dl || !(dl.btns || ['OK']).includes(id)) S('tap "' + t + '": no dialog button with that text in this step') }
        else if (!els[pid] || !els[pid][id]) S('tap: unknown element "' + t + '"');
      });
    });
  });
  const total = Object.keys(D).length;
  console.log('Lecture ' + n + ': ' + total + ' demo' + (total === 1 ? '' : 's') + (errs.length ? ', ' + errs.length + ' problem(s)' : ', OK'));
  errs.forEach(e => console.log('  ' + e));
  if (errs.length) process.exitCode = 1;
  return total;
}
const arg = process.argv[2];
if (arg === 'all') { let t = 0; for (let i = 1; i <= 16; i++) t += check(i); console.log('Total demos: ' + t) } else check(+arg);
