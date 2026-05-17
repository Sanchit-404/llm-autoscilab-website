// ── Scroll-to-top ──────────────────────────────────────────────
const scrollBtn = document.getElementById('scrollTop');
window.addEventListener('scroll', () => {
  scrollBtn.classList.toggle('visible', window.scrollY > 400);
}, { passive: true });
scrollBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ── BibTeX copy ─────────────────────────────────────────────────
document.getElementById('copyBibtex').addEventListener('click', function () {
  const text = document.getElementById('bibtexContent').innerText;
  navigator.clipboard.writeText(text).then(() => {
    this.textContent = '✓ Copied!';
    this.classList.add('copied');
    setTimeout(() => { this.textContent = 'Copy'; this.classList.remove('copied'); }, 2000);
  });
});

// ── Scroll-spy: highlight active nav link ───────────────────────
const navLinks = document.querySelectorAll('.topnav-links a[href^="#"]');
const sectionIds = [...navLinks].map(a => a.getAttribute('href').slice(1));
const sectionEls = sectionIds.map(id => document.getElementById(id)).filter(Boolean);

function updateActiveLink() {
  const scrollY = window.scrollY + 80; // offset for sticky nav
  let active = sectionEls[0];
  for (const s of sectionEls) {
    if (s.offsetTop <= scrollY) active = s;
  }
  navLinks.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + active.id);
  });
}
window.addEventListener('scroll', updateActiveLink, { passive: true });
updateActiveLink();

// ── Fade-in on scroll ───────────────────────────────────────────
const fadeEls = document.querySelectorAll('.fade-in');
if ('IntersectionObserver' in window) {
  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        fadeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  fadeEls.forEach(el => fadeObserver.observe(el));
} else {
  // fallback: show all immediately
  fadeEls.forEach(el => el.classList.add('visible'));
}

// ── Stat counter animation ──────────────────────────────────────
function animateCounter(el) {
  const target = el.dataset.count;
  const isFloat = target.includes('.');
  const isSuffix = /[^0-9.]/.test(target);
  const suffix = target.replace(/[\d.]/g, '');
  const num = parseFloat(target);
  const duration = 1400;
  const start = performance.now();

  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    // ease-out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = num * eased;
    el.textContent = (isFloat ? current.toFixed(1) : Math.round(current)) + suffix;
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

const statNumbers = document.querySelectorAll('.stat .number[data-count]');
if ('IntersectionObserver' in window) {
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  statNumbers.forEach(el => counterObserver.observe(el));
}
