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
  clock.textContent = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date());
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
