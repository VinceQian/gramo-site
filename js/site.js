const nav = document.querySelector('.nav');
const toggle = nav?.querySelector('.nav-toggle');
const links = nav?.querySelector('.nav-links');

if (toggle && links) {
  const desktop = window.matchMedia('(min-width: 761px)');

  function updateMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('nav--open', open);
  }

  toggle.addEventListener('click', () => {
    updateMenu(toggle.getAttribute('aria-expanded') !== 'true');
  });

  links.addEventListener('click', (event) => {
    if (event.target.closest('a')) updateMenu(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      updateMenu(false);
      toggle.focus();
    }
  });

  desktop.addEventListener('change', () => {
    if (desktop.matches) updateMenu(false);
  });

  document.documentElement.classList.add('js');
}

function openLinkedAnswer() {
  const target = document.getElementById(window.location.hash.slice(1));
  if (target instanceof HTMLDetailsElement) target.open = true;
}

window.addEventListener('hashchange', openLinkedAnswer);
openLinkedAnswer();
