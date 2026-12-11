const toggle = document.querySelector('.toggle');
const menu = document.querySelector('#menu');
function wireDialog(dialog, opener) {
  dialog.querySelector('button').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    document.documentElement.style.overflowY = '';
    opener()?.focus({preventScroll:true});
    if (dialog === menu) toggle.setAttribute('aria-expanded','false');
  });
  dialog.addEventListener('keydown', event => {
    if (event.key !== 'Tab') return;
    const controls = [...dialog.querySelectorAll('a,button')];
    const target = event.shiftKey ? controls.at(-1) : controls[0];
    if (document.activeElement === (event.shiftKey ? controls[0] : controls.at(-1))) {
      event.preventDefault();
      target.focus();
    }
  });
}
function openDialog(dialog) {
  dialog.showModal();
  document.documentElement.style.overflowY = 'hidden';
}
wireDialog(menu, () => toggle);
toggle.addEventListener('click', () => {
  openDialog(menu);
  toggle.setAttribute('aria-expanded','true');
});
const lightbox = document.querySelector('#lightbox');
if (lightbox) {
  let opener;
  wireDialog(lightbox, () => opener);
  document.querySelectorAll('.enlarge').forEach(link => link.addEventListener('click', event => {
    event.preventDefault();
    opener = link;
    const image = new Image();
    image.src = link.href;
    image.alt = link.querySelector('img').alt;
    lightbox.querySelector('div').replaceChildren(image);
    openDialog(lightbox);
  }));
}
const hero = document.querySelector('.hero');
const floating = document.querySelector('.float');
const booking = document.querySelector('.closing .primary');
function updateChat() {
  const box = booking.getBoundingClientRect();
  const hide = hero.getBoundingClientRect().bottom > 0 || (box.bottom > 0 && box.top < innerHeight);
  floating.hidden = hide;
  floating.inert = hide;
  floating.tabIndex = hide ? -1 : 0;
}
const observer = new IntersectionObserver(updateChat);
[hero,booking].forEach(el => observer.observe(el));
const openingPhoto = hero.querySelector('[data-wide-alt]');
if (openingPhoto) {
  const wide = matchMedia('(min-width:850px)');
  const describe = () => openingPhoto.alt = wide.matches ? openingPhoto.dataset.wideAlt : openingPhoto.dataset.mobileAlt;
  wide.addEventListener('change',describe);
  describe();
}
