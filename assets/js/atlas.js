/* Enhance the complete, printable list. The list remains the only source of paper data. */
(() => {
  const root = document.getElementById('papers');
  if (!root) return;
  const plot = root.querySelector('.plot');
  const toggle = root.querySelector('.view-mode');
  const pager = root.querySelector('.pager');
  const index = pager.querySelector('.position');
  const studies = root.querySelector('.studies');
  const groups = Array.from(studies.querySelectorAll('.subject'));
  const items = Array.from(studies.querySelectorAll('.study')).map((paper, id) => ({
    id,
    paper,
    title: paper.querySelector('h4').textContent.trim(),
    year: paper.querySelector('.venue').textContent.match(/20\d{2}/)?.[0],
    group: paper.closest('.subject')
  }));
  if (!items.length || items.some(item => !item.year)) return;

  const years = Array.from(new Set(items.map(item => item.year))).sort();
  const axis = document.createElement('div');
  axis.className = 'plot-axis';
  axis.setAttribute('aria-hidden', 'true');
  axis.append(document.createElement('span'));
  const columns = ['var(--label-width)'];
  years.forEach(year => {
    const tick = document.createElement('span');
    tick.textContent = year;
    axis.append(tick);
    const count = Math.max(...groups.map(group =>
      items.filter(item => item.year === year && item.group === group).length));
    columns.push('minmax(' + (count * 32) + 'px,' + (count > 2 ? 1.9 : 1) + 'fr)');
  });
  plot.style.setProperty('--columns', columns.join(' '));
  plot.append(axis);

  const rows = groups.map(group => {
    const row = document.createElement('div');
    row.className = 'plot-row';
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'plot-label';
    const members = items.filter(item => item.group === group);
    button.addEventListener('click', () => select(members[0].id));
    row.append(button);
    years.forEach(year => {
      const cell = document.createElement('div');
      cell.className = 'plot-cell';
      cell.dataset.year = year;
      members.filter(item => item.year === year).forEach(item => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'point';
        dot.title = item.title;
        dot.addEventListener('click', () => select(item.id));
        item.dot = dot;
        cell.append(dot);
      });
      row.append(cell);
    });
    plot.append(row);
    return {group, button, row, members};
  });

  let current = 0;
  function labels() {
    rows.forEach(({group, button, members}) => {
      const label = group.querySelector('h3').textContent.trim();
      button.textContent = label;
      members.forEach(({year, title, dot}) => dot.setAttribute('aria-label', [label, year, title].join(' · ')));
    });
  }
  function select(id) {
    current = (id + items.length) % items.length;
    const active = items[current];
    rows.forEach(({row, button, group}) => {
      const selected = active.group === group;
      group.classList.toggle('is-active', selected);
      row.classList.toggle('is-active', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    items.forEach(({paper, dot, id}) => {
      paper.classList.toggle('is-active', current === id);
      dot.setAttribute('aria-pressed', String(current === id));
    });
    index.textContent = (current + 1) + ' / ' + items.length;
    const zh = document.documentElement.lang.startsWith('zh');
    const label = active.group.querySelector('h3').textContent.trim();
    const note = active.paper.querySelector('p').textContent.trim();
    root.querySelector('.selection-note').textContent =
      [label, active.year, active.title, note].join(zh ? '。' : '. ');
  }
  function view(mode) {
    const chart = mode === 'chart';
    root.classList.toggle('is-chart', chart);
    plot.hidden = pager.hidden = !chart;
    toggle.querySelectorAll('button').forEach(btn =>
      btn.setAttribute('aria-pressed', String(btn.dataset.view === mode)));
  }

  const announcement = document.createElement('div');
  announcement.className = 'selection-note sr-only';
  announcement.setAttribute('role', 'status');
  root.append(announcement);
  pager.querySelectorAll('button').forEach(btn =>
    btn.addEventListener('click', () => select(current + Number(btn.dataset.step))));
  toggle.querySelectorAll('button').forEach(btn =>
    btn.addEventListener('click', () => view(btn.dataset.view)));

  // Keyboard navigation follows the visual positions, including clusters in one year.
  plot.addEventListener('keydown', event => {
    const origin = items.find(item => item.dot === event.target);
    if (!origin) return;
    const rowIndex = groups.indexOf(origin.group);
    const points = Array.from(rows[rowIndex].row.querySelectorAll('.point'));
    const col = points.indexOf(origin.dot);
    let next;
    if (event.key === 'ArrowLeft') next = points[(col + points.length - 1) % points.length];
    if (event.key === 'ArrowRight') next = points[(col + 1) % points.length];
    if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      const offset = event.key === 'ArrowUp' ? -1 : 1;
      const row = rows[(rowIndex + offset + rows.length) % rows.length];
      const distance = item => Math.abs(item.year - origin.year);
      next = row.members.reduce((a,b) => distance(a) <= distance(b) ? a : b).dot;
    }
    if (next) {
      event.preventDefault();
      next.focus();
      next.click();
    }
  });
  document.addEventListener('site:languagechange', () => {
    labels();
    select(current);
  });
  labels();
  select(0);
  view('chart');
  toggle.hidden = false;
})();
