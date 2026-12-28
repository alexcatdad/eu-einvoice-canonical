/** Run after uploading the production artifact. Existing schema IDs and API clients still need the original files. */
import { readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { SITE_URL } from './site.js';

const dist = join(import.meta.dir, '..', 'dist');
for (const file of readdirSync(dist, { recursive: true, encoding: 'utf8' })) {
  if (!file.endsWith('.html')) continue;
  const route =
    file === '404.html'
      ? ''
      : file
          .split('/')
          .map(encodeURIComponent)
          .join('/')
          .replace(/(^|\/)index\.html$/, '$1');
  const target = SITE_URL + route;
  writeFileSync(
    join(dist, file),
    `<!doctype html><meta charset="utf-8"><title>Site moved</title>
<link rel="canonical" href="${target}">
<script>location.replace("${target}" + location.search + location.hash)</script>
<noscript><meta http-equiv="refresh" content="0;url=${target}"></noscript>
<a href="${target}">Continue to the new site</a>`,
  );
}
