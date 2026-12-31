import { projects } from '../data/projects.mjs';
import { arrow, number, contact, flag, visual } from './layout.mjs';

export function caseStudy(project, index) {
  const next = projects[(index + 1) % projects.length];
  return `<article class="wrap study">
    <div class="study-index">
      <a href="../../#work">${arrow('left')} Selected work</a>
      <span class="micro">Project ${number(index)} / ${String(projects.length).padStart(2,'0')}</span>
    </div>
    <div class="study-head">
      <h1>${project.title}<span class="dot">.</span></h1>
      <div><p class="category">${flag(project.country, '../../')}${project.category}</p><p class="intro">${project.summary}</p></div>
    </div>
    ${visual(project,'../../')}
    <div class="study-body">
      <h2>${project.problem}</h2>
      <div>
        ${[['Engineering focus',project.focus],[project.lens,project.consideration]]
          .map(([title,text])=>`<section><h3>${title}</h3><p>${text}</p></section>`).join('')}
        ${contact('Discuss your project')}
      </div>
    </div>
    <a class="next" href="../${next.slug}/"><span class="micro">Next project</span><span>${next.title}</span>${arrow('right')}</a>
  </article>`;
}
