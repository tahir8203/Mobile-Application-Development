// Builds pdf/MAD-Lecture-NN.pdf for every lecture by printing handout.html?l=N with headless Edge or Chrome.
// Usage (from the repository folder):  node tools/build-pdfs.js        (all 16)
//                                       node tools/build-pdfs.js 3 8   (only lectures 3 and 8)
// Rebuild the PDFs whenever a slide file changes. Nothing is downloaded; it uses the browser already on this PC.
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), { execFile } = require('child_process');
const run = (cmd, args) => new Promise((res, rej) => execFile(cmd, args, { timeout: 180000 }, e => e ? rej(e) : res()));
const ROOT = path.resolve(__dirname, '..'), OUT = path.join(ROOT, 'pdf');
const BROWSERS = [process.env.PDF_BROWSER,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/google-chrome', '/usr/bin/chromium',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].filter(Boolean);
const browser = BROWSERS.find(p => fs.existsSync(p));
if (!browser) { console.error('No Edge or Chrome found. Set PDF_BROWSER to the browser path.'); process.exit(1); }
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.json': 'application/json', '.webmanifest': 'application/manifest+json' };
const server = http.createServer((req, res) => {
  const p = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
  if (!p.startsWith(ROOT) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(res);
});
server.listen(0, '127.0.0.1', async () => {
  const port = server.address().port; fs.mkdirSync(OUT, { recursive: true });
  const only = process.argv.slice(2).map(Number).filter(n => n >= 1 && n <= 16);
  const list = only.length ? only : Array.from({ length: 16 }, (_, i) => i + 1);
  const profile = fs.mkdtempSync(path.join(require('os').tmpdir(), 'mad-pdf-'));
  try {
    for (const n of list) {
      const file = path.join(OUT, 'MAD-Lecture-' + String(n).padStart(2, '0') + '.pdf');
      try { fs.unlinkSync(file); } catch (e) {}
      await run(browser, ['--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check', '--user-data-dir=' + profile,
        '--no-pdf-header-footer', '--virtual-time-budget=15000', '--run-all-compositor-stages-before-draw',
        '--print-to-pdf=' + file, 'http://127.0.0.1:' + port + '/handout.html?l=' + n]);
      if (!fs.existsSync(file)) throw new Error('No PDF written for lecture ' + n);
      console.log('Lecture ' + n + ': ' + path.relative(ROOT, file) + ' (' + Math.round(fs.statSync(file).size / 1024) + ' KB)');
    }
  } catch (e) { console.error(e.message); process.exitCode = 1;
  } finally { server.close(); try { fs.rmSync(profile, { recursive: true, force: true }); } catch (e) {} }
});
