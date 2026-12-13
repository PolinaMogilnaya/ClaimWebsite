document.documentElement.classList.add('js');
const header = document.querySelector('header');
const button = document.querySelector('.glyph');
const mobile = matchMedia('(max-width: 700px)');
function setMenu(open) {
  header.classList.toggle('open', open);
  button.setAttribute('aria-expanded', open);
}
function sync() { button.disabled = !mobile.matches; setMenu(false); }
button.addEventListener('click', () => setMenu(!header.classList.contains('open')));
addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
addEventListener('pageshow', sync);
mobile.addEventListener('change', sync);
sync();
