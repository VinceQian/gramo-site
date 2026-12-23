const biteDemo = document.querySelector('[data-bite-demo]');

if (biteDemo) {
  const zh = document.documentElement.lang === 'zh-CN';
  const action = biteDemo.querySelector('[data-bite-action]');
  const status = biteDemo.querySelector('[data-bite-status]');
  const reading = biteDemo.querySelector('[data-bite-reading]');
  const empty = biteDemo.querySelector('[data-bite-empty]');
  const entry = biteDemo.querySelector('[data-bite-entry]');
  const amount = biteDemo.querySelector('[data-bite-amount]');

  function weighExample() {
    biteDemo.dataset.stage = 'weighing';
    action.setAttribute('aria-disabled', 'true');
    action.textContent = zh ? '称重中…' : 'Weighing…';
    status.textContent = zh ? '正在等读数稳定。' : 'Waiting for the reading to settle.';
    reading.textContent = '18 g';
    empty.hidden = false;
    entry.hidden = true;

    window.setTimeout(() => {
      biteDemo.dataset.stage = 'ready';
      action.textContent = zh ? '送到嘴边' : 'Take a bite';
      action.removeAttribute('aria-disabled');
      status.textContent = zh ? '已锁定 18 克。模拟勺子触碰嘴唇，记下这一口。' : '18 g saved. Take the bite to log it.';
    }, 1000);
  }

  function logExample() {
    biteDemo.dataset.stage = 'logged';
    empty.hidden = true;
    entry.hidden = false;
    action.textContent = zh ? '再试一次' : 'Try again';
    status.textContent = zh ? '第一口已记录，本餐共 18 克。' : 'First bite logged. Your meal total is 18 g.';

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || typeof amount.animate !== 'function') return;
    const source = reading.getBoundingClientRect();
    const target = amount.getBoundingClientRect();
    const x = source.left + (source.width - target.width) / 2 - target.left;
    const y = source.top + (source.height - target.height) / 2 - target.top;
    amount.animate(
      [
        { transform: `translate(${x}px, ${y}px) scale(1.2)`, opacity: 0 },
        { opacity: 1, offset: 0.25 },
        { transform: 'translate(0, 0) scale(1)', opacity: 1 },
      ],
      { duration: 480, easing: 'cubic-bezier(0.2, 0.75, 0.2, 1)' }
    );
  }

  action.addEventListener('click', () => {
    const stage = biteDemo.dataset.stage;
    if (stage === 'weighing') return;
    if (stage === 'ready') {
      logExample();
    } else {
      weighExample();
    }
  });

  biteDemo.querySelector('[data-bite-actions]').hidden = false;
}
