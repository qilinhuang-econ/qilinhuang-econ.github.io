import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync } from 'node:fs';
import { dirname, relative, resolve, sep } from 'node:path';

const root = resolve('dist');
const out = resolve('offline');
const seen = new Set();
function exportFile(file) {
  if (seen.has(file)) return;
  if (!file.startsWith(root + sep) || !existsSync(file)) throw Error('Missing local asset: ' + file);
  seen.add(file);
  const dest = resolve(out, relative(root, file));
  mkdirSync(dirname(dest), { recursive: true });
  if (!file.endsWith('.html')) return copyFileSync(file, dest);
  let html = readFileSync(file, 'utf8');
  html = html.replace(/\b(href|src)="\/(?!\/)([^"]*)"/g, (_, attr, url) => {
    const [path, fragment] = url.split('#');
    const target = resolve(root, path || '.', path && !path.endsWith('/') ? '' : 'index.html');
    exportFile(target);
    const local = relative(dirname(file), target).split(sep).join('/');
    return attr + '="' + local + (fragment ? '#' + fragment : '') + '"';
  });
  // The gallery is self-contained. A deferred inline module works on file URLs.
  writeFileSync(dest, html);
}
exportFile(resolve(root, 'index.html'));
console.log('Offline files:', seen.size);
