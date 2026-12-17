/* Checks that tools/explain-src/lNN.md has one section for every slide of lecture NN (titles must match exactly).
   Usage: node tools/check-explain.js NN */
const path = require('path'), n = +process.argv[2], pad = String(n).padStart(2, '0');
global.window = {}; const X = {};
const plain = t => String(t || '').replace(/<\/?em>/g, '').replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (m, a, b) => b || a).trim();
global.MAD = { explain: (k, m) => Object.assign(X, m), deck: (k, d) => {
  const keys = [d.title, 'By the end of this lecture you can…'].concat(d.bloom ? ['Learning outcomes: Head, Heart, Hand'] : [], d.update !== false ? ['In 2026: what changed'] : [], d.slides.map(s => plain(s.title || s.q)));
  const missing = keys.filter(k => !X[k]), unused = Object.keys(X).filter(k => !keys.includes(k));
  console.log('Lecture ' + n + ': ' + keys.length + ' slides, ' + (keys.length - missing.length) + ' explained');
  if (missing.length) console.log('MISSING:\n  ' + missing.join('\n  '));
  if (unused.length) console.log('UNUSED (title does not match any slide):\n  ' + unused.join('\n  '));
  if (missing.length || unused.length) process.exitCode = 1;
} };
require(path.join(__dirname, '..', 'assets', 'explain', 'l' + pad + '.js'));
require(path.join(__dirname, '..', 'assets', 'slides', 'l' + pad + '.js'));
