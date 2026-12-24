const menue = document.getElementById('menue');
const burger = document.querySelector('.burger');
const schalten = offen => {
  menue.classList.toggle('offen', offen);
  burger.setAttribute('aria-expanded', offen);
};
burger.addEventListener('click', () => schalten(!menue.classList.contains('offen')));
menue.addEventListener('click', e => { if (e.target.closest('a')) schalten(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { schalten(false); } });

// Textmarker und Strich zeichnen sich, sobald sie ins Bild kommen.
const beobachter = new IntersectionObserver(eintraege => {
  for (const e of eintraege) if (e.isIntersecting) {
    e.target.classList.add('sichtbar');
    beobachter.unobserve(e.target);
  }
}, { threshold: 0.6 });
document.querySelectorAll('.marker, .strich').forEach(el => beobachter.observe(el));
