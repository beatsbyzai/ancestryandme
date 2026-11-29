// Mirrors the live Ancestry & Me page (zai.zone/ancestryandme) into this
// repository, which GitHub Pages serves at ancestryand.me.
//
// It downloads the rendered page (with the questions from Notion already
// in it) and every same-site file it uses (CSS, JS, images, fonts),
// including files the CSS and JS refer to, and writes them at the same
// paths here. It only adds or updates files; nothing is deleted (e.g.
// cover.jpg, the share image, stays).
//
// Usage: node .github/scripts/sync-from-zai.mjs [pageUrl] [outDir]
//   pageUrl defaults to https://zai.zone/ancestryandme
//   outDir defaults to the repository root

import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const pageUrl = new URL(process.argv[2] || 'https://zai.zone/ancestryandme');
const outDir = resolve(process.argv[3] || join(dirname(fileURLToPath(import.meta.url)), '..', '..'));
const origin = pageUrl.origin;

// Only mirror files under these folders (what the page actually uses).
const ALLOWED = /^\/(ancestryandme|js|fonts)\/[^?#]+\.(css|js|png|jpe?g|gif|svg|ico|woff2?|ttf|otf|webp)$/i;

async function get(url) {
  const res = await fetch(url, { redirect: 'follow' });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${url}`);
  return res;
}

async function writeIfChanged(path, data) {
  const file = join(outDir, path);
  try {
    const old = await readFile(file);
    if (Buffer.compare(old, data) === 0) return false;
  } catch {}
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, data);
  return true;
}

// Same-site paths referenced in HTML attributes, CSS url(...) and JS strings.
function findPaths(text) {
  const found = new Set();
  const patterns = [
    /(?:src|href)\s*=\s*["']([^"']+)["']/gi,
    /url\(\s*["']?([^"')]+)["']?\s*\)/gi,
    /["'`](\/(?:ancestryandme|js|fonts)\/[^"'`\s]+)["'`]/gi,
  ];
  for (const re of patterns) {
    for (const m of text.matchAll(re)) {
      let u;
      try { u = new URL(m[1], pageUrl); } catch { continue; }
      if (u.origin !== origin) continue;
      if (ALLOWED.test(u.pathname)) found.add(u.pathname);
    }
  }
  return found;
}

const changed = [];

const html = await (await get(pageUrl)).text();
if (!html.includes('class="question"')) {
  throw new Error('The page has no questions; not overwriting index.html (Notion or the site may be down).');
}
if (await writeIfChanged('index.html', Buffer.from(html))) changed.push('index.html');

const queue = [...findPaths(html)];
const seen = new Set(queue);
while (queue.length) {
  const path = queue.shift();
  const res = await get(origin + path);
  const data = Buffer.from(await res.arrayBuffer());
  if (await writeIfChanged(path.slice(1), data)) changed.push(path.slice(1));
  if (/\.(css|js)$/i.test(path)) {
    for (const p of findPaths(data.toString('utf8'))) {
      if (!seen.has(p)) { seen.add(p); queue.push(p); }
    }
  }
}

console.log(`Checked ${seen.size + 1} files from ${pageUrl}`);
console.log(changed.length ? `Updated:\n  ${changed.join('\n  ')}` : 'Already up to date.');
