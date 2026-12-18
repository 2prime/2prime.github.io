(function () {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.site-nav');

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('is-open', !open);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        toggle.click();
        toggle.focus();
      }
    });

    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) {
        toggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
      }
    });
  }

  document.querySelectorAll('[data-visitor-map]').forEach(function (widget) {
    const embed = widget.querySelector('[data-visitor-map-widget]');
    const fallback = widget.querySelector('[data-visitor-map-fallback]');
    const script = widget.querySelector('[data-visitor-map-script]');
    if (!embed || !fallback) return;

    let map = null;
    let timeout;
    const observer = new MutationObserver(inspectMap);

    function updateMap() {
      const available = !!map && map.naturalWidth > 0;
      embed.hidden = !available;
      fallback.hidden = available;
      if (available) {
        clearTimeout(timeout);
        observer.disconnect();
      }
    }

    function inspectMap() {
      const image = embed.querySelector('span > img');
      if (!image || image === map) return;
      map = image;
      map.alt = 'World map of visitor locations';
      map.addEventListener('load', updateMap);
      map.addEventListener('error', updateMap);
      if (map.complete) updateMap();
    }

    observer.observe(embed, { childList: true, subtree: true });
    if (script) script.addEventListener('error', updateMap);
    timeout = setTimeout(updateMap, 12000);
    inspectMap();
  });

  const papers = Array.from(document.querySelectorAll('.paper'));
  const filterButtons = Array.from(document.querySelectorAll('.filter-button'));
  const search = document.querySelector('.publication-search');
  const empty = document.querySelector('.paper-empty');
  let activeFilter = 'all';

  function updatePapers() {
    if (!papers.length) return;
    const query = search ? search.value.trim().toLowerCase() : '';
    let visible = 0;

    papers.forEach(function (paper) {
      const category = paper.dataset.category || '';
      const haystack = [paper.textContent, paper.dataset.searchEn || '', paper.dataset.searchZh || ''].join(' ').toLowerCase();
      const categoryMatch = activeFilter === 'all' || category.split(' ').includes(activeFilter);
      const searchMatch = !query || haystack.includes(query);
      paper.hidden = !(categoryMatch && searchMatch);
      if (!paper.hidden) visible += 1;
    });

    if (empty) empty.hidden = visible !== 0;
  }

  filterButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      activeFilter = button.dataset.filter || 'all';
      filterButtons.forEach(function (item) {
        item.setAttribute('aria-pressed', String(item === button));
      });
      updatePapers();
    });
  });

  if (search) search.addEventListener('input', updatePapers);
  document.addEventListener('site:languagechange', updatePapers);

  const viewer = document.querySelector('.paper-viewer');
  if (viewer && typeof viewer.showModal === 'function') {
    const canvas = viewer.querySelector('.diagram-canvas');
    const heading = viewer.querySelector('#diagram-title');
    const caption = viewer.querySelector('#diagram-caption');
    document.querySelectorAll('.paper-figure').forEach(function (link) {
      link.setAttribute('aria-haspopup', 'dialog');
      link.addEventListener('click', function (event) {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        const source = link.querySelector('img');
        const image = source.cloneNode();
        image.loading = 'eager';
        image.alt = ''; // The caption supplies the localized description.
        canvas.replaceChildren(image);
        heading.textContent = link.closest('.paper').querySelector('h3').textContent.trim();
        caption.textContent = source.alt;
        viewer.showModal();
      });
    });
    viewer.addEventListener('click', function (event) {
      if (event.target === viewer) viewer.close();
    });
  }

  const courseContent = document.querySelector('.course-content');
  const courseToc = document.querySelector('.course-toc');

  if (courseContent && courseToc) {
    const headings = Array.from(courseContent.querySelectorAll(':scope > h1, :scope > h2'));

    headings.forEach(function (heading, index) {
      if (!heading.id) heading.id = 'course-section-' + (index + 1);
      const link = document.createElement('a');
      link.href = '#' + heading.id;
      link.textContent = heading.textContent.trim();
      courseToc.appendChild(link);
    });
  }
})();
