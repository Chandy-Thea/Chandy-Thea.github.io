// Nav background on scroll
const nav = document.querySelector('.nav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 40);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Mobile menu drawer
const menuToggle = document.querySelector('.menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
if (menuToggle && mobileMenu) {
  const setMenu = (open) => {
    menuToggle.classList.toggle('open', open);
    mobileMenu.classList.toggle('open', open);
    nav.classList.toggle('menu-open', open);
    document.body.classList.toggle('menu-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    mobileMenu.setAttribute('aria-hidden', String(!open));
  };
  menuToggle.addEventListener('click', () => setMenu(!mobileMenu.classList.contains('open')));
  mobileMenu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && mobileMenu.classList.contains('open')) setMenu(false); });
  window.addEventListener('resize', () => { if (window.innerWidth > 900 && mobileMenu.classList.contains('open')) setMenu(false); });
}

// Image skeleton loading
document.querySelectorAll('img').forEach((img) => {
  const markLoaded = () => {
    img.classList.add('loaded');
    img.closest('.profile-photo, .img-placeholder, .project-scene')?.classList.add('img-loaded');
  };
  if (img.complete && img.naturalWidth > 0) {
    markLoaded();
  } else {
    img.addEventListener('load', markLoaded, { once: true });
    img.addEventListener('error', markLoaded, { once: true });
  }
});

// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

// Accordion: only one open at a time
document.querySelectorAll('.accordion').forEach((acc) => {
  acc.querySelectorAll('details').forEach((d) => {
    d.addEventListener('toggle', () => {
      if (d.open) acc.querySelectorAll('details').forEach((o) => o !== d && (o.open = false));
    });
  });
});

// Copy email button
const copyBtn = document.querySelector('.copy-email');
if (copyBtn) {
  copyBtn.addEventListener('click', () => {
    navigator.clipboard?.writeText(copyBtn.dataset.copy).then(() => {
      const orig = copyBtn.textContent;
      copyBtn.textContent = 'Copied!';
      setTimeout(() => { copyBtn.textContent = orig; }, 2000);
    });
  });
}

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();
