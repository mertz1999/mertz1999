import { countries } from '../data/projects.mjs';
import { linkedin, navigation } from '../data/studio.mjs';

export const number = i => String(i + 1).padStart(2, '0');
export const escapeHTML = string => string.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
export const label = name => `<p class="label">${name}</p>`;
export const arrow = (direction = 'out') => `<svg class="arrow ${direction}" aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.75"><path d="${direction === 'out' ? 'M4 20 20 4M5 4h15v15' : 'M3 12h18m-8-8 8 8-8 8'}"/></svg>`;
export const contact = (text, style = 'primary') => `<a class="button ${style}" href="${linkedin}" target="_blank" rel="noopener noreferrer">${text}${arrow()}<span class="sr-only"> (LinkedIn, opens in a new tab)</span></a>`;
const brand = base => `<a class="brand" href="${base || '#top'}" aria-label="Reza Tanaki home"><img width="82" height="32" src="${base}assets/mark.svg" alt="">Reza Tanaki</a>`;

function header(base) {
  return `<header class="wrap mast">
    ${brand(base)}
    <nav aria-label="Primary" id="navigation">
      ${navigation.map(([id, name]) => `<a href="${base}#${id}">${name}</a>`).join('')}
    </nav>
    ${contact('Let’s talk', 'outline compact')}
    <button class="menu" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="navigation" hidden><span></span><span></span></button>
  </header>`;
}

function footer(base) {
  return `<footer class="wrap foot">
    ${brand(base)}
    <nav aria-label="Footer"><a href="${base}#process">Process</a><a href="${base}#faq">FAQ</a><a href="${linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn ${arrow()}</a></nav>
    <a class="micro" href="#top">Back to top ${arrow('up')}</a>
  </footer>`;
}

export function flag(code, base = '') {
  const name = escapeHTML(countries[code]);
  return `<img class="country-flag" src="${base}assets/flags/${code}.svg" alt="${name}" title="${name}">`;
}

export function visual(project, base = '') {
  const position = project.artPosition ? ` style="object-position:${escapeHTML(project.artPosition)}"` : '';
  return `<figure class="art">
    <img class="project-image" src="${base}assets/projects/${project.art}" width="621" height="412" alt="${escapeHTML(project.alt)}"${position} ${base ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">
    ${base ? '' : flag(project.country)}
    <figcaption>${project.caption ?? (base ? 'Concept visualization' : 'Concept')}</figcaption>
  </figure>`;
}

export function layout({body, title, description, site, path = '', homeTitle}) {
  const base = path ? '../../' : '';
  const canonical = site && site + path;
  const social = (site || base) + 'assets/social.jpg';
  const person = { '@type': 'Person', name: 'Reza Tanaki', jobTitle: 'Independent AI and Software Engineer', sameAs: [linkedin], ...(site && {url:site}) };
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      person, { '@type':'WebSite', name:homeTitle, ...(site && {url:site}), inLanguage:'en', author:person },
      ...(path ? [{'@type':'CreativeWork', name:title.split(' — ')[0], description, creator:person, ...(site && {url:canonical})}] : [])
    ]
  };
  const safeTitle = escapeHTML(title);
  const safeDescription = escapeHTML(description);
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${safeTitle}</title>
  <meta name="description" content="${safeDescription}">
  <meta name="theme-color" content="#07090D">
  ${canonical ? `<link rel="canonical" href="${canonical}"><meta property="og:url" content="${canonical}">` : ''}
  <meta property="og:type" content="${path ? 'article' : 'website'}">
  <meta property="og:site_name" content="Reza Tanaki">
  <meta property="og:title" content="${safeTitle}">
  <meta property="og:description" content="${safeDescription}">
  <meta property="og:image" content="${social}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Reza Tanaki, independent AI engineering studio. Engineering beyond the obvious.">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:image" content="${social}">
  <link rel="icon" href="${base}assets/favicon.svg" type="image/svg+xml">
  ${path ? '' : '<link rel="preload" as="image" href="assets/field-small.webp" media="(max-width: 700px)" fetchpriority="high">'}
  <link rel="preload" href="${base}assets/fonts/inter.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${base}assets/site.css">
  <script type="application/ld+json">${JSON.stringify(schema).replaceAll('<', '\\u003c')}</script>
  <script defer src="${base}assets/site.js"></script>
</head>
<body id="top" class="${path ? 'case' : 'home'}">
  <a class="skip" href="#main">Skip to content</a>
  ${header(base)}
  <main id="main">${body}</main>
  ${footer(base)}
</body>
</html>`;
}
