// ============================================================
// CONFIGURAÇÃO — edite aqui se o número de WhatsApp ou a
// mensagem padrão mudarem no futuro.
// ============================================================
const WHATS_NUMBER = "5551998926792"; // 55 (Brasil) + 51 (DDD) + 998926792
const WHATS_MSG = encodeURIComponent("Olá! Vim pelo site e gostaria de saber mais sobre os filhotes San Villodre Poms 🐾");
const WHATS_LINK = `https://wa.me/${WHATS_NUMBER}?text=${WHATS_MSG}`;

document.querySelectorAll('#wa-nav, #wa-mobile, #wa-hero, #wa-local, #wa-cta, #wa-foot, #wa-float, .ask-wa')
  .forEach(el => el.setAttribute('href', WHATS_LINK));

// ============================================================
// MENU MOBILE
// ============================================================
const burger = document.getElementById('burger');
const menu = document.getElementById('mobileMenu');
if (burger && menu) {
  burger.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', isOpen);
  });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    menu.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  }));
}

// ============================================================
// ANO NO RODAPÉ
// ============================================================
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ============================================================
// CARROSSÉIS (funciona para "Nossos cachorros" e "Nossos clientes")
// ============================================================
function initCarousel(trackId, prevId, nextId, progressId) {
  const track = document.getElementById(trackId);
  const prevBtn = document.getElementById(prevId);
  const nextBtn = document.getElementById(nextId);
  const progressBar = document.getElementById(progressId);

  if (!track) return;

  const scrollByAmount = () => {
    const slide = track.querySelector('.car-slide');
    if (!slide) return track.clientWidth * 0.8;
    const slideWidth = slide.getBoundingClientRect().width;
    const gap = 20;
    // scroll by ~2 slides on desktop, 1 on narrow screens
    const perView = Math.max(1, Math.floor(track.clientWidth / (slideWidth + gap)));
    return (slideWidth + gap) * Math.max(1, perView - 1);
  };

  prevBtn?.addEventListener('click', () => {
    track.scrollBy({ left: -scrollByAmount(), behavior: 'smooth' });
  });
  nextBtn?.addEventListener('click', () => {
    track.scrollBy({ left: scrollByAmount(), behavior: 'smooth' });
  });

  const updateProgress = () => {
    const max = track.scrollWidth - track.clientWidth;
    const pct = max > 0 ? (track.scrollLeft / max) * 100 : 0;
    if (progressBar) progressBar.style.width = Math.max(6, pct) + '%';
  };
  track.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress);
  updateProgress();
}

initCarousel('dogsTrack', 'carPrev', 'carNext', 'carProgressBar');
initCarousel('clientsTrack', 'clientsPrev', 'clientsNext', 'clientsProgressBar');
