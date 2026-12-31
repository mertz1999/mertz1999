import { mkdir, cp, writeFile, rm } from 'node:fs/promises';
import { title, description } from '../src/data/studio.mjs';
import { projects } from '../src/data/projects.mjs';
import { layout, escapeHTML } from '../src/components/layout.mjs';
import { homepage } from '../src/components/home.mjs';
import { caseStudy } from '../src/components/case.mjs';

let site = '';
if (process.env.SITE_URL) {
  const url = new URL(process.env.SITE_URL);
  if (!['https:', 'http:'].includes(url.protocol) || url.search || url.hash || url.username || url.password) {
    throw new Error('SITE_URL must be a public HTTP(S) site root without credentials, query or fragment.');
  }
  site = url.href.replace(/\/*$/, '/');
}
const pages = [
  {path:'', title, description, body:homepage},
  ...projects.map((p,i) => ({
    path:`work/${p.slug}/`, title:`${p.title} — Reza Tanaki`,
    description:p.summary, body:caseStudy(p,i)
  }))
];

await rm('dist',{recursive:true, force:true});
await cp('src/assets','dist/assets',{recursive:true});
for (const page of pages) {
  await mkdir('dist/' + page.path, {recursive:true});
  await writeFile('dist/' + page.path + 'index.html', layout({...page,site,homeTitle:title}));
}
// A sitemap requires absolute URLs. Local previews have no assumed public origin.
if (site) {
  const rows = pages.map(({path}) => `  <url><loc>${escapeHTML(site + path)}</loc></url>`).join('\n');
  await writeFile('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${rows}
</urlset>\n`);
}
await writeFile('dist/robots.txt', 'User-agent: *\nAllow: /\n' + (site ? `Sitemap: ${site}sitemap.xml\n` : ''));
await writeFile('dist/.nojekyll','');
console.log(`Built ${pages.length} pages for ${site || 'local preview (no canonical origin)'}. `);
