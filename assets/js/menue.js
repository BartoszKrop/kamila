const menue = document.getElementById('menue');
const burger = document.querySelector('.burger');
const schalten = offen => {
  menue.classList.toggle('offen', offen);
  burger.setAttribute('aria-expanded', offen);
};
burger.addEventListener('click', () => schalten(!menue.classList.contains('offen')));
menue.addEventListener('click', e => { if (e.target.closest('a')) schalten(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { schalten(false); } });

// Alles, was sich beim Scrollen bewegt, bekommt einmalig die Klasse "sichtbar".
const beobachte = (selektor, optionen) => {
  const b = new IntersectionObserver(eintraege => {
    for (const e of eintraege) if (e.isIntersecting) {
      e.target.classList.add('sichtbar');
      b.unobserve(e.target);
    }
  }, optionen);
  document.querySelectorAll(selektor).forEach(el => b.observe(el));
};

// Blöcke, die sanft einblenden; Geschwister nacheinander.
[
  '.willkommen .innen > *', '.therapie', '.ueber .zwei > *', '.galerie img',
  '.kontakt .drei > *', '.opinie-kopf', '.karte', '.einladung', '.opinie-fuss',
  '.seite .bilder > *', '.preise > *'
].forEach(s => document.querySelectorAll(s).forEach(el => {
  const nr = [...el.parentElement.children].indexOf(el);
  el.style.setProperty('--nach', Math.min(nr, 4) * 0.12 + 's');
  el.classList.add('auf');
}));
beobachte('.auf, .bild', { rootMargin: '0px 0px -8% 0px' });
beobachte('.marker, .strich, .zeichnen, .sterne', { threshold: 0.6 });

// Pfeile für die Bewertungen
const karten = document.querySelector('.karten');
const pfeile = document.querySelector('.pfeile');
if (karten && pfeile) {
  const [zurueck, weiter] = pfeile.children;
  const pruefen = () => {
    const rest = karten.scrollWidth - karten.clientWidth;
    pfeile.hidden = rest < 8;
    zurueck.disabled = karten.scrollLeft < 8;
    weiter.disabled = karten.scrollLeft > rest - 8;
  };
  pfeile.addEventListener('click', e => {
    const knopf = e.target.closest('button');
    if (!knopf) return;
    const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const breite = karten.firstElementChild.offsetWidth + 20;
    karten.scrollBy({ left: knopf.dataset.richtung * breite, behavior: ruhig ? 'auto' : 'smooth' });
  });
  karten.addEventListener('scroll', pruefen, { passive: true });
  addEventListener('resize', pruefen);
  pruefen();
}
