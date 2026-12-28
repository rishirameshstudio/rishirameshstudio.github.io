const menuButton = document.querySelector('.menu-toggle');
const menuPanel = document.querySelector('.menu-panel');
function setMenu(open) {
  document.body.classList.toggle('menu-open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  menuPanel.setAttribute('aria-hidden', String(!open));
}
menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
menuPanel.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', event => { if (event.key === 'Escape') setMenu(false); });

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));

const clock = document.querySelector('#clock');
function updateClock() {
  clock.textContent = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date());
}
if (clock) {
  updateClock();
  setInterval(updateClock, 60000);
}

const marquee = document.querySelector('.case-marquee');
const marqueeToggle = document.querySelector('.marquee-toggle');
if (marquee && marqueeToggle) {
  marqueeToggle.addEventListener('click', () => {
    const paused = marquee.classList.toggle('is-paused');
    marqueeToggle.querySelector('.marquee-label').textContent = paused ? 'Play' : 'Pause';
    marqueeToggle.querySelector('.marquee-icon').textContent = paused ? '▶' : '❚❚';
    marqueeToggle.setAttribute('aria-label', paused ? 'Play slider' : 'Pause slider');
    marqueeToggle.setAttribute('aria-pressed', String(paused));
  });
}

document.querySelectorAll('.case-slideshow').forEach((show) => {
  const track = show.querySelector('.slideshow-track');
  if (!track) return;
  const slides = [...track.children];
  const prevBtn = show.querySelector('[data-dir="prev"]');
  const nextBtn = show.querySelector('[data-dir="next"]');
  const counter = show.querySelector('.slideshow-counter');
  let i = 0;
  const update = () => {
    track.style.transform = `translateX(-${i * 100}%)`;
    if (counter) counter.textContent = `${String(i + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
  };
  if (prevBtn) prevBtn.addEventListener('click', () => { i = (i - 1 + slides.length) % slides.length; update(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { i = (i + 1) % slides.length; update(); });
  update();
});

document.querySelectorAll('.case-toggle').forEach((toggle) => {
  const track = toggle.querySelector('.case-toggle-track');
  const labels = [...toggle.querySelectorAll('.case-toggle-label')];
  const panes = [...toggle.querySelectorAll('.case-toggle-pane')];
  if (!track) return;
  const setState = (target) => {
    const isAfter = target === 'after';
    track.setAttribute('aria-checked', String(isAfter));
    labels.forEach((l) => l.classList.toggle('is-active', l.getAttribute('data-toggle-target') === target));
    panes.forEach((p) => p.classList.toggle('is-active', p.getAttribute('data-toggle-pane') === target));
  };
  track.addEventListener('click', () => {
    setState(track.getAttribute('aria-checked') === 'true' ? 'before' : 'after');
  });
  labels.forEach((label) => {
    label.addEventListener('click', () => setState(label.getAttribute('data-toggle-target')));
  });
});

document.querySelectorAll('[data-carousel]').forEach((carousel) => {
  const viewport = carousel.querySelector('.carousel-viewport');
  const track = carousel.querySelector('.carousel-track');
  const prevBtn = carousel.querySelector('[data-dir="prev"]');
  const nextBtn = carousel.querySelector('[data-dir="next"]');
  if (!track || !prevBtn || !nextBtn) return;
  const slides = [...track.children];
  const mobile = window.matchMedia('(max-width: 760px)');
  const perView = () => (mobile.matches ? 1 : 2);
  const maxIndex = () => Math.max(0, slides.length - perView());
  const step = () => (slides.length > 1 ? slides[1].offsetLeft - slides[0].offsetLeft : viewport.clientWidth);
  let i = 0;
  const update = () => {
    i = Math.min(i, maxIndex());
    track.style.transform = `translateX(-${i * step()}px)`;
    prevBtn.disabled = i === 0;
    nextBtn.disabled = i >= maxIndex();
  };
  prevBtn.addEventListener('click', () => { i = Math.max(0, i - 1); update(); });
  nextBtn.addEventListener('click', () => { i = Math.min(maxIndex(), i + 1); update(); });
  window.addEventListener('resize', update);
  update();
});

const filterBar = document.querySelector('.project-filters');
const filterToggle = document.querySelector('.filter-toggle');
const filterPills = [...document.querySelectorAll('.filter-pill')];
const workRows = [...document.querySelectorAll('#projects .work-row')];
if (filterBar && filterToggle) {
  const toggleLabel = filterToggle.querySelector('.filter-toggle-label');
  filterToggle.addEventListener('click', () => {
    const open = filterToggle.getAttribute('aria-expanded') !== 'true';
    filterToggle.setAttribute('aria-expanded', String(open));
    filterBar.classList.toggle('is-open', open);
  });
  filterPills.forEach(pill => pill.addEventListener('click', () => {
    pill.setAttribute('aria-pressed', String(pill.getAttribute('aria-pressed') !== 'true'));
    const active = filterPills.filter(p => p.getAttribute('aria-pressed') === 'true').map(p => p.dataset.filter);
    workRows.forEach(row => {
      const scope = (row.dataset.scope || '').split(' ');
      row.hidden = active.length > 0 && !active.some(tag => scope.includes(tag));
    });
    toggleLabel.textContent = active.length ? `Filter (${active.length})` : 'Filter';
  }));
}
