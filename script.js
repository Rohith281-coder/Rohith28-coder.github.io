// ── NAVBAR SCROLL ────────────────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// ── HAMBURGER ─────────────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ── REVEAL ON SCROLL ──────────────────────────────────────────
const revealEls = document.querySelectorAll(
  '.reveal, .reveal-delay-1, .reveal-delay-2, .reveal-delay-3, .reveal-delay-4, ' +
  '.skill-card, .project-card, .cert-card, .timeline-item, .stat-card'
);

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // Add staggered delay for grid children
      const siblings = Array.from(entry.target.parentElement.children);
      const idx = siblings.indexOf(entry.target);
      if (!entry.target.style.transitionDelay &&
          !entry.target.classList.contains('reveal-delay-1')) {
        entry.target.style.transitionDelay = `${idx * 0.08}s`;
      }
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity .6s ease, transform .6s ease';
  observer.observe(el);
});

// ── ACTIVE NAV LINK ───────────────────────────────────────────
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) {
      current = sec.getAttribute('id');
    }
  });
  navAnchors.forEach(a => {
    a.classList.remove('active');
    if (a.getAttribute('href') === `#${current}`) a.classList.add('active');
  });
});

// ── ANIMATED CHART BARS ───────────────────────────────────────
const chartCard = document.querySelector('.chart-card');
if (chartCard) {
  const barObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      document.querySelectorAll('.bar').forEach(bar => {
        bar.style.height = bar.style.getPropertyValue('--h') || bar.getAttribute('style').match(/--h:(.*?)[;)]/)?.[1];
      });
      barObserver.disconnect();
    }
  }, { threshold: 0.5 });
  barObserver.observe(chartCard);
}

// ── SMOOTH NAV HIGHLIGHT ──────────────────────────────────────
const style = document.createElement('style');
style.textContent = `.nav-links a.active { color: var(--accent); font-weight: 600; }`;
document.head.appendChild(style);

// ── TYPING TAGLINE EFFECT ─────────────────────────────────────
const tagline = document.querySelector('.hero-tagline');
if (tagline) {
  const original = tagline.innerHTML;
  // Just trigger the reveal — the text is static for SEO friendliness
  setTimeout(() => tagline.classList.add('visible'), 500);
}

// ── COUNTER ANIMATION ─────────────────────────────────────────
function animateCounter(el, target, suffix = '') {
  const isPercent = suffix.includes('%');
  const isTilde   = target.toString().startsWith('~');
  const num       = parseFloat(target.toString().replace(/[^0-9.]/g, ''));
  let start       = 0;
  const duration  = 1200;
  const step      = 16;
  const increment = num / (duration / step);

  const timer = setInterval(() => {
    start += increment;
    if (start >= num) {
      start = num;
      clearInterval(timer);
    }
    const display = Number.isInteger(num) ? Math.floor(start) : start.toFixed(1);
    el.textContent = (isTilde ? '~' : '') + display + suffix;
  }, step);
}

const statNums = document.querySelectorAll('.stat-num');
const statObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el  = entry.target;
      const raw = el.textContent.trim();
      if (raw.includes('%'))  animateCounter(el, raw, '%');
      else if (raw.includes('K')) animateCounter(el, parseInt(raw) , 'K');
      statObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });
statNums.forEach(n => statObserver.observe(n));
