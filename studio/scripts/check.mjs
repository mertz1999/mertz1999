import { strict as assert } from 'node:assert';
import { execFileSync } from 'node:child_process';
import { readdirSync, statSync } from 'node:fs';
import { countries, projects } from '../src/data/projects.mjs';
import { partners, linkedin, questions, stages } from '../src/data/studio.mjs';

for (const dir of ['src', 'scripts']) {
  for (const file of readdirSync(dir, {recursive:true}).filter(f => /\.m?js$/.test(f))) {
    execFileSync(process.execPath, ['--check', dir+'/'+file]);
  }
}
assert.equal(projects.length, 9);
assert.equal(new Set(projects.map(p => p.slug)).size, projects.length);
for (const project of projects) {
  for (const key of ['slug','title','category','summary','problem','focus','consideration','lens','alt','art']) {
    assert(project[key]?.trim(), `Missing ${key} for ${project.slug}`);
  }
  assert.match(project.slug, /^[a-z0-9]+(-[a-z0-9]+)*$/);
  assert(Object.hasOwn(countries, project.country), 'Unknown country for ' + project.slug);
  assert(statSync('src/assets/flags/'+project.country+'.svg').size > 0);
  assert.match(project.art, /^[a-z0-9-]+\.(webp|png|jpg)$/);
  assert(statSync('src/assets/projects/'+project.art).size > 0);
}
assert.equal(linkedin, 'https://www.linkedin.com/in/rezatz');
assert.equal(partners.length, 4);
assert.equal(stages.length, 4);
assert.equal(questions.length, 6);
console.log('Source syntax, project content, contact, partnerships and artwork checked.');
