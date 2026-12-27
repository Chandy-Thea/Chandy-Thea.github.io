// Nav background on scroll
const nav = document.querySelector('.nav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 40);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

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

// Budget chip selection
document.querySelectorAll('.chips.selectable button').forEach((btn) => {
  btn.addEventListener('click', () => {
    btn.parentElement.querySelectorAll('button').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
  });
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();
