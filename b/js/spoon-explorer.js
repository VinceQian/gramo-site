const spoonExplorer = document.querySelector('[data-spoon-explorer]');
const modelButtons = Array.from(spoonExplorer.querySelectorAll('[data-select-model]'));
const modelViews = Array.from(spoonExplorer.querySelectorAll('[data-model-view]'));
const partButtons = Array.from(spoonExplorer.querySelectorAll('[data-part]'));
const detailViews = Array.from(spoonExplorer.querySelectorAll('[data-detail-view]'));
const spoonStatus = spoonExplorer.querySelector('[data-spoon-status]');

function showSpoonDetail(part, modelName) {
  const activeDetail = detailViews.find((view) => view.dataset.detailView === part);

  for (const button of partButtons) {
    button.setAttribute('aria-pressed', String(button.dataset.part === part));
  }

  for (const view of detailViews) {
    view.hidden = view !== activeDetail;
  }

  const title = activeDetail.querySelector('h3').textContent;
  const description = activeDetail.querySelector('p').textContent;
  spoonStatus.textContent = [modelName, title, description].filter(Boolean).join(' ');
}

for (const button of modelButtons) {
  button.addEventListener('click', () => {
    if (button.getAttribute('aria-pressed') === 'true') return;

    const activeModel = modelViews.find((view) => view.dataset.modelView === button.dataset.selectModel);
    for (const modelButton of modelButtons) {
      modelButton.setAttribute('aria-pressed', String(modelButton === button));
    }
    for (const view of modelViews) {
      view.hidden = view !== activeModel;
    }

    showSpoonDetail(activeModel.querySelector('[data-part]').dataset.part, button.textContent);
  });
}

for (const button of partButtons) {
  button.addEventListener('click', () => showSpoonDetail(button.dataset.part));
}

for (const control of spoonExplorer.querySelectorAll('[data-explorer-control]')) {
  control.hidden = false;
}
