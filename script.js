const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#nav');
menu?.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') === 'true';
  menu.setAttribute('aria-expanded', String(!open));
  nav.classList.toggle('open', !open);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu?.getAttribute('aria-expanded') === 'true') {
    menu.setAttribute('aria-expanded', 'false');
    nav.classList.remove('open');
    menu.focus();
  }
});
const tocLinks = [...document.querySelectorAll('.toc a')];
if (tocLinks.length && 'IntersectionObserver' in window) {
  const sections = tocLinks.map(link => document.getElementById(link.hash.slice(1))).filter(Boolean);
  const update = () => {
    const current = [...sections].reverse().find(section => section.getBoundingClientRect().top <= 155);
    tocLinks.forEach(link => link.classList.toggle('active', current && link.hash === '#' + current.id));
  };
  update();
  window.addEventListener('scroll', update, {passive:true});
}
