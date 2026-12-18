/* The full paper list and its disclosures also work without scripting. */
(() => {
  const root = document.getElementById('papers');
  const dials = root?.querySelector('.area-dials');
  if (!dials) return;

  const buttons = Array.from(dials.querySelectorAll('.area-dial'));
  const panels = buttons.map(button => document.getElementById(button.getAttribute('aria-controls')));
  if (!buttons.length || panels.some(panel => !panel)) return;

  let current = -1;
  function show(index) {
    current = index;
    panels.forEach((panel, i) => {
      buttons[i].setAttribute('aria-expanded', String(i === index));
      panel.hidden = i !== index;
      if (panel.hidden) panel.querySelectorAll('details[open]').forEach(item => { item.open = false; });
    });
  }

  function followFragment() {
    const index = panels.findIndex(panel => '#' + panel.id === location.hash);
    if (index >= 0) {
      show(index);
      root.scrollIntoView({block: 'start'});
    }
  }

  buttons.forEach((button, index) => {
    button.addEventListener('click', () => {
      show(current === index ? -1 : index);
      if (current === -1) return;
      const first = panels[index].querySelector('summary');
      if (first && first.getBoundingClientRect().bottom > window.innerHeight - 16) {
        root.scrollIntoView({block: 'start'});
      }
    });
    button.addEventListener('keydown', event => {
      const step = {ArrowRight: 1, ArrowLeft: -1, Home: -index, End: buttons.length - 1 - index}[event.key];
      if (step === undefined) return;
      event.preventDefault();
      buttons[(index + step + buttons.length) % buttons.length].focus();
    });
  });

  root.querySelectorAll('details.study').forEach(study => {
    study.addEventListener('toggle', () => {
      if (!study.open) return;
      const box = study.getBoundingClientRect();
      if (box.top < 74 || box.bottom > window.innerHeight - 12) study.scrollIntoView({block: 'center'});
    });
  });
  root.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || current < 0) return;
    const study = panels[current].querySelector('details[open]');
    if (study) {
      study.open = false;
      study.querySelector('summary').focus();
    } else {
      buttons[current].focus();
      show(-1);
    }
  });

  show(-1);
  dials.hidden = false;
  followFragment();
  window.addEventListener('hashchange', followFragment);
})();
