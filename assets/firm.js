const select = query => document.querySelector(query);
const notice = select('#notice');
const review = document.documentElement.hasAttribute('data-private-review');
if (!review) notice.showModal();
notice.addEventListener('cancel', event => {
  if (!review) event.preventDefault();
});
select('#agree').onclick = () => notice.close();
select('#exit-site').onclick = () => location.replace('about:blank');
select('#read-notice').onclick = () => notice.showModal();

const nav = select('.mast');
const toggle = select('.menu-toggle');
function openMenu(state) {
  nav.classList.toggle('expanded',state);
  toggle.setAttribute('aria-expanded',String(state));
  toggle.setAttribute('aria-label',state ? 'Close menu' : 'Open menu');
}
toggle.onclick = event => {
  openMenu(!nav.classList.contains('expanded'));
  if (event.detail===0 && nav.classList.contains('expanded')) select('#navigation a').focus();
};
document.addEventListener('click',event => {
  if (!toggle.contains(event.target)) openMenu(false);
});
document.addEventListener('keydown',event => {
  if (event.key==='Escape' && nav.classList.contains('expanded')) {
    openMenu(false);
    toggle.focus();
  }
});
nav.addEventListener('focusout',event => {
  if (!nav.contains(event.relatedTarget)) openMenu(false);
});

document.querySelectorAll('[data-open]').forEach(button => {
  const modal = document.getElementById(button.dataset.open);
  button.onclick = () => {
    modal.showModal();
    modal.scrollTop = 0;
  };
  modal.querySelector('.close-modal').onclick = () => modal.close();
  modal.addEventListener('click',event => {
    if (event.target===modal) modal.close();
  });
});
