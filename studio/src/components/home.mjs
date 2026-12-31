import { projects } from '../data/projects.mjs';
import { partners, stages, questions } from '../data/studio.mjs';
import { arrow, label, number, contact, visual, escapeHTML } from './layout.mjs';

const hero = `<section class="hero wrap" aria-labelledby="headline">
  <div class="hero-copy">
    ${label('Independent AI Engineering Studio')}
    <h1 id="headline">Engineering<br>beyond the<br>obvious<span class="dot">.</span></h1>
    <p class="lead">I help founders and agencies turn AI prototypes into reliable products.</p>
    <div class="actions">${contact('Discuss your project')}<a href="#work" class="button outline">Explore my work${arrow('down')}</a></div>
  </div>
  <div class="field" aria-hidden="true">
    <picture><source media="(max-width: 700px)" srcset="assets/field-small.webp"><img src="assets/field.webp" alt="" width="1254" height="1254" fetchpriority="high" decoding="async"></picture>
    <canvas hidden></canvas>
    <i></i><i></i><i></i><i></i>
  </div>
  <div class="hero-legend">
    <a class="scroll" href="#philosophy" aria-label="Engineering philosophy">${arrow('down')}</a>
    <button class="motion" aria-label="Pause artwork" hidden type="button"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="currentColor"><path d="M7 5h3v14H7zm7 0h3v14h-3z"/></svg></button>
  </div>
</section>`;

const philosophy = `<section id="philosophy" class="section wrap split">
  <h2>A prototype proves the idea. <span class="muted">A product has to work every day.</span></h2>
  <p class="intro">I design for missing data, dropped connections and the moments when AI gets it wrong.</p>
</section>`;

const work = `<section class="section wrap" id="work">
  <h2>Selected work<span class="dot">.</span></h2>
  <div class="portfolio">${projects.map(p => `<article class="project">
    <a href="work/${p.slug}/">
      ${visual(p)}
      <h3>${p.title} ${arrow()}</h3>
    </a>
  </article>`).join('')}</div>
</section>`;

const partnerships = `<section class="section" id="partnerships">
  <div class="wrap split">
    <div><h2>Partnerships<span class="dot">.</span></h2>
      <p class="principles">I can work under your brand or alongside your team. We agree on ownership and confidentiality up front.</p>
      ${contact('Discuss a partnership')}
    </div>
    <div class="partners">${partners.map(([title,text])=>`<div><h3>${escapeHTML(title)}</h3><p>${text}</p></div>`).join('')}</div>
  </div>
</section>`;

const process = `<section id="process" class="section wrap">
  <h2>How I work<span class="dot">.</span></h2>
  <ol class="timeline">${stages.map(([title,text],i)=>`<li><span class="index">${number(i)}</span><h3>${title}</h3><p>${text}</p></li>`).join('')}</ol>
</section>`;

const about = `<section id="about" class="section">
  <div class="wrap split">
    <div class="portrait" aria-hidden="true"><img src="assets/portrait.webp" loading="lazy" width="960" height="760" alt=""></div>
    <div><h2>I’m Reza Tanaki<span class="dot">.</span></h2>
      <p class="intro">I’m an independent AI engineer with five years of experience building software, from voice interfaces to tools for clinical teams.</p>
    </div>
  </div>
</section>`;

const faq = `<section id="faq" class="section wrap split">
  <h2>FAQ<span class="dot">.</span></h2>
  <div class="accordion">${questions.map(([q,a],i)=>`<details>
    <summary><h3>${q}</h3><span class="plus" aria-hidden="true"></span></summary>
    <div class="answer"><p>${a}</p>${i===questions.length-1?contact('Discuss your project','text-link'):''}</div>
  </details>`).join('')}</div>
</section>`;

const closing = `<section class="section closing" id="contact">
  <img class="wave" src="assets/wave.webp" width="1200" height="760" alt="" loading="lazy">
  <div class="wrap">
    <h2>Build something<br>that matters<span class="dot">.</span></h2>
    <div class="actions">${contact('Connect on LinkedIn')}${contact('Discuss a partnership','outline')}</div>
  </div>
</section>`;

export const homepage = [hero,philosophy,work,partnerships,process,about,faq,closing].join('\n');
