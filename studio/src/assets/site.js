const mast = document.querySelector('.mast');
const menu = mast.querySelector('.menu');
const mobile = matchMedia('(max-width:790px)');

// Without scripting, navigation stays expanded and the native FAQ still works.
function toggleMenu(open) {
  mast.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
function syncNav() {
  toggleMenu(false);
  menu.hidden = !mobile.matches;
  if (mobile.matches) menu.after(mast.querySelector('nav'));
  else mast.querySelector('.brand').after(mast.querySelector('nav'));
}
mast.classList.add('enhanced');
syncNav();
mobile.addEventListener('change', syncNav);
menu.addEventListener('click', () => toggleMenu(!mast.classList.contains('open')));
document.addEventListener('click', event => {
  if (!mast.contains(event.target) || event.target.closest('a')) toggleMenu(false);
});
mast.addEventListener('focusout', event => {
  if (event.relatedTarget && !mast.contains(event.relatedTarget)) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && mast.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});

const field = document.querySelector('.field');
if (field) {
  const allowed = matchMedia('(min-width:791px) and (prefers-reduced-motion:no-preference) and (pointer:fine)');
  let dispose;
  let request = 0;
  async function updateField() {
    const current = ++request;
    dispose?.();
    dispose = null;
    if (!allowed.matches) return;
    const image = field.querySelector('img');
    try {
      const [, { createField }] = await Promise.all([image.decode(), import('./field.js')]);
      if (current === request && allowed.matches) dispose = createField(field, image);
    } catch {
      // The underlying still is also the complete, non-interactive artwork.
    }
  }
  allowed.addEventListener('change', updateField);
  updateField();
}
