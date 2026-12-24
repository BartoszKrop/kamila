const menue = document.getElementById('menue');
const burger = document.querySelector('.burger');
const schalten = offen => {
  menue.classList.toggle('offen', offen);
  burger.setAttribute('aria-expanded', offen);
};
burger.addEventListener('click', () => schalten(!menue.classList.contains('offen')));
menue.addEventListener('click', e => { if (e.target.closest('a')) schalten(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { schalten(false); } });
