import { strict as assert } from 'node:assert';
import { readFileSync, statSync } from 'node:fs';
import { projects } from '../src/data/projects.mjs';
import { linkedin } from '../src/data/studio.mjs';

const pages = ['', ...projects.map(p => 'work/'+p.slug+'/')];
const read = path => readFileSync('dist/'+path, 'utf8');
const tags = new Set(), descriptions = new Set();
const site = process.env.SITE_URL ? new URL(process.env.SITE_URL).href.replace(/\/*$/, '/') : '';
let links = 0;
for (const path of pages) {
  const html = read(path+'index.html');
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(ids.length,new Set(ids).size,'Duplicate IDs on '+path);
  assert.equal(html.match(/<h1[ >]/g)?.length,1);
  assert.match(html, /<html lang="en">/);
  assert.doesNotMatch(html, /undefined|lorem ipsum|mailto:|tel:/i);
  tags.add(html.match(/<title>([^<]+)<\/title>/)[1]);
  descriptions.add(html.match(/name="description" content="([^"]+)"/)[1]);
  const graph = JSON.parse(html.match(/application\/ld\+json">(.+?)<\/script>/)[1])['@graph'];
  assert(graph.some(node=>node['@type']==='Person' && node.sameAs.includes(linkedin)));
  assert(graph.some(node=>node['@type']==='WebSite'));
  if (site) {
    assert(html.includes(`rel="canonical" href="${site+path}"`));
    assert(html.includes(`property="og:image" content="${site}assets/social.jpg"`));
    assert(read('sitemap.xml').includes('<loc>'+site+path+'</loc>'));
  } else assert(!html.includes('rel="canonical"'));
  for (const [,ref] of html.matchAll(/(?:src|srcset|href)="([^"]+)"/g)) {
    if (site && ref === site+path) continue;
    if (ref.startsWith('https://')) {
      assert.equal(ref, linkedin);
    } else {
      assert(!ref.startsWith('/'), 'Absolute path '+ref);
      const target = new URL(ref,'http://localhost/subdir/'+path);
      assert(target.pathname.startsWith('/subdir/'), 'Link escapes the project folder '+ref);
      const local = target.pathname.slice('/subdir/'.length);
      const file = local + (!local || local.endsWith('/') ? 'index.html' : '');
      assert(statSync('dist/'+file).size > 0, 'Missing file '+file);
      if (target.hash) assert(read(file).includes('id="'+target.hash.slice(1)+'"'), 'Missing anchor '+ref);
    }
    links++;
  }
  for (const image of html.matchAll(/<img\b[^>]*>/g)) assert.match(image[0], / alt="/);
  assert(html.includes('href="'+linkedin+'"'));
}
assert.equal(tags.size, pages.length);
assert.equal(descriptions.size, pages.length);
assert(read('robots.txt').includes('Allow: /'));
if (site) assert(read('robots.txt').includes('Sitemap: '+site+'sitemap.xml'));
for (const [,file] of read('assets/site.css').matchAll(/url\(([^)]+)\)/g)) assert(statSync('dist/assets/'+file).size>0);
assert(statSync('dist/assets/social.jpg').size>0);
assert(statSync('dist/assets/field.js').size>0);
console.log(`Verified ${pages.length} pages, ${links} links and asset references, anchors, fonts and metadata.`);
