// Puts a mode's readable source (modes/<key>.html) into index.html, where every game lives as a
// base64 page in MODES, and optionally its 300x200 JPEG thumbnail into THUMBS.
//   node modes/embed.mjs bubbles Bubbles --after balloon --thumb path/to/bubbles.jpg
// Run it again after editing the source; it replaces the old copy. Then bump CACHE in sw.js.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const argv = process.argv.slice(2);
const opt = (name) => { const i = argv.indexOf(name); return i >= 0 ? argv[i + 1] : null; };
const [key, name] = argv;
if (!key || !name) throw new Error('usage: node modes/embed.mjs <key> <Name> [--after <key>] [--thumb <jpg>]');
const index = fileURLToPath(new URL('../index.html', import.meta.url));
const html = readFileSync(fileURLToPath(new URL(`./${key}.html`, import.meta.url)), 'utf8');
const entry = `{key:'${key}',name:'${name}',url:'data:text/html;base64,${Buffer.from(html, 'utf8').toString('base64')}'},`;

const lines = readFileSync(index, 'utf8').split('\n');
const at = lines.findIndex((l) => l.startsWith(`{key:'${key}',`));
if (at >= 0) lines[at] = entry;
else {
  const after = opt('--after');
  const prev = after ? lines.findIndex((l) => l.startsWith(`{key:'${after}',`)) : lines.findIndex((l) => l.startsWith('];')) - 1;
  if (prev < 0) throw new Error(`no mode ${after} to put it after`);
  lines.splice(prev + 1, 0, entry);
}
const thumb = opt('--thumb');
if (thumb) {
  const t = lines.findIndex((l) => l.startsWith('const THUMBS={'));
  const url = `data:image/jpeg;base64,${readFileSync(thumb).toString('base64')}`;
  const re = new RegExp(`(^|[{,])${key}:'data:image/jpeg;base64,[^']*'`);
  lines[t] = re.test(lines[t]) ? lines[t].replace(re, `$1${key}:'${url}'`) : lines[t].replace(/};\s*$/, `,${key}:'${url}'};`);
}
writeFileSync(index, lines.join('\n'));
console.log(`${key}: ${at >= 0 ? 'replaced' : 'added'} (${html.length} chars)${thumb ? ' with its thumbnail' : ''}`);
