const biteDemo = document.querySelector('[data-bite-demo]');

if (biteDemo) {
  const action = biteDemo.querySelector('[data-bite-action]');
  const status = biteDemo.querySelector('[data-bite-status]');
  const reading = biteDemo.querySelector('[data-bite-reading]');
  const empty = biteDemo.querySelector('[data-bite-empty]');
  const entry = biteDemo.querySelector('[data-bite-entry]');
  const amount = biteDemo.querySelector('[data-bite-amount]');

  function weighExample() {
    biteDemo.dataset.stage = 'weighing';
    action.setAttribute('aria-disabled', 'true');
    action.textContent = 'Checking stability…';
    status.textContent = 'Saving the weight of this spoonful.';
    reading.textContent = '18 g';
    empty.hidden = false;
    entry.hidden = true;

    window.setTimeout(() => {
      biteDemo.dataset.stage = 'ready';
      action.textContent = 'Simulate taking a bite';
      action.removeAttribute('aria-disabled');
      status.textContent = '18 grams saved. Simulate mouth contact to log the bite.';
    }, 1000);
  }

  function logExample() {
    biteDemo.dataset.stage = 'logged';
    empty.hidden = true;
    entry.hidden = false;
    action.textContent = 'Weigh another sample';
    status.textContent = 'One bite added to the meal record: 18 grams.';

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
