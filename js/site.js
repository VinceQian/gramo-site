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

// Keep deep links and the current section when switching languages.
const locale = document.querySelector('.locale');
if (locale) {
  const base = locale.getAttribute('href');
  function localizeTarget() {
    const id = location.hash.slice(1);
    locale.href = base + (document.getElementById(id) ? location.hash : '');
  }
  localizeTarget();
  window.addEventListener('hashchange', localizeTarget);
  document.querySelectorAll('.faq-list details').forEach(item => {
    item.addEventListener('toggle', () => {
      if (item.open) locale.href = base + '#' + item.id;
      else if (locale.hash === '#' + item.id) locale.href = base;
    });
  });
}
const copyMail = document.querySelector('[data-copy]');
if (copyMail) {
  const status = copyMail.parentElement.querySelector('[role="status"]');
  const link = copyMail.previousElementSibling;
  const cn = document.documentElement.lang === 'zh-CN';
  copyMail.hidden = false;
  let timer;
  copyMail.addEventListener('click', async () => {
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(link.textContent.trim());
      status.textContent = cn ? '邮箱地址已复制' : 'Email address copied';
    } catch {
      const range = new Range();
      range.selectNodeContents(link);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = cn ? '地址已选中，请手动复制' : 'Address selected. Copy it manually.';
    }
    timer = setTimeout(() => { status.textContent = ''; }, 3400);
  });
}
