const pages = Array.from(document.querySelectorAll('.page'));
const pageButtons = document.querySelectorAll('[data-go]');

// Scroll to section when buttons are clicked; keep default vertical scrolling
function scrollToPage(name) {
  const el = pages.find(p => p.dataset.page === name);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}


// Update `active` class based on which section is closest to viewport center
function updateActive() {
  const viewportCenter = window.innerHeight / 2;
  let closestIdx = -1;
  let closestDist = Infinity;
  pages.forEach((p, i) => {
    const r = p.getBoundingClientRect();
    const center = r.top + r.height / 2;
    const dist = Math.abs(center - viewportCenter);
    if (dist < closestDist) {
      closestDist = dist;
      closestIdx = i;
    }
  });
  pages.forEach((p, i) => p.classList.toggle('active', i === closestIdx));
}

let scrollTimer = null;
window.addEventListener('scroll', () => {
  if (scrollTimer) clearTimeout(scrollTimer);
  scrollTimer = setTimeout(updateActive, 100);
});

// Initialize active state
updateActive();

// Keyboard support: arrow keys scroll to neighboring sections
window.addEventListener('keydown', (e) => {
  const currentIndex = pages.findIndex(p => p.classList.contains('active'));
  if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
    const next = (currentIndex + 1) % pages.length;
    pages[next].scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
    const prev = (currentIndex - 1 + pages.length) % pages.length;
    pages[prev].scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
});
