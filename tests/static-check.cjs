const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const html = read('ingles.html');
let count = 0;
for (const match of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
  const [, attrs, body] = match;
  const src = attrs.match(/\bsrc=["']([^"']+)["']/i);
  const file = src && src[1].split('?')[0];
  new vm.Script(file ? read(file) : body, { filename: file || 'inline-' + count + '.js' });
  count++;
}
assert(count > 0);
const manifest = JSON.parse(read('manifest.webmanifest'));
for (const icon of manifest.icons) assert(fs.existsSync(path.join(root, icon.src)), icon.src);
assert(fs.existsSync(path.join(root, manifest.start_url.split('?')[0])));
assert(html.indexOf('js/storage.js') > html.indexOf('const app=document.querySelector'), 'Storage follows DOM binding');
assert(html.indexOf('js/storage.js') < html.indexOf('const restoredProgress='), 'Storage precedes progress restoration');
assert(html.indexOf('js/comfort.js') < html.indexOf('backup.js'), 'Preserve initialization order');
console.log('PASS: ' + count + ' classic scripts compile; manifest assets and initialization order verified.');
