const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ===== HEADER: sombra ao rolar =====
const header = document.querySelector('.site-header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

// ===== BARRA DE PROGRESSO DE ROLAGEM =====
const scrollProgress = document.getElementById('scrollProgress');
function updateScrollProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const pct = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  scrollProgress.style.width = pct + '%';
}
window.addEventListener('scroll', updateScrollProgress, { passive: true });
window.addEventListener('resize', updateScrollProgress);
updateScrollProgress();

// ===== MENU MOBILE =====
const navToggle = document.getElementById('navToggle');
const navMobile = document.getElementById('navMobile');

const iconMenu = '<svg class="icon" viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>';
const iconClose = '<svg class="icon" viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';

function closeNavMobile() {
  navMobile.classList.remove('open');
  navToggle.setAttribute('aria-expanded', 'false');
  navToggle.setAttribute('aria-label', 'Abrir menu');
  navToggle.innerHTML = iconMenu;
}

navToggle.addEventListener('click', () => {
  const open = navMobile.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  navToggle.innerHTML = open ? iconClose : iconMenu;
});

navMobile.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', closeNavMobile);
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 900) closeNavMobile();
});

// ===== LINK ATIVO NO MENU CONFORME A SEÇÃO VISÍVEL =====
const navAnchors = document.querySelectorAll('.nav-desktop a[href^="#"], .nav-mobile a[href^="#"]');
const spySections = [...new Set(
  Array.from(navAnchors).map((a) => a.getAttribute('href'))
)].map((id) => document.querySelector(id)).filter(Boolean);

const spyObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const id = '#' + entry.target.id;
      navAnchors.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === id));
    }
  });
}, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });

spySections.forEach((sec) => spyObserver.observe(sec));

// ===== ANIMAÇÃO REVEAL AO SCROLL =====
document.querySelectorAll('.sobre-media, .contato-info').forEach((el) => el.classList.add('reveal-left'));
document.querySelectorAll('.sobre-content, .contato-mapa').forEach((el) => el.classList.add('reveal-right'));

const revealGroups = [
  '.section-head',
  '.sobre-media',
  '.sobre-content',
  '.mvv-card',
  '.produto-card',
  '.servico-card',
  '.contato-info',
  '.contato-mapa',
];

revealGroups.forEach((selector) => {
  document.querySelectorAll(selector).forEach((el, i) => {
    el.classList.add('reveal');
    el.style.setProperty('--reveal-delay', `${Math.min(i, 5) * 0.08}s`);
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

// ===== PARALLAX SUAVE NA FOTO DO HERO =====
const heroImg = document.querySelector('.hero-arch img');
if (heroImg && !reduceMotion) {
  window.addEventListener('scroll', () => {
    if (window.innerWidth <= 900) { heroImg.style.transform = ''; return; }
    const y = Math.min(window.scrollY, 800);
    heroImg.style.transform = `translateY(${y * 0.08}px) scale(1.02)`;
  }, { passive: true });
}

// ===== VOLTAR AO TOPO =====
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  backToTop.classList.toggle('show', window.scrollY > 600);
}, { passive: true });

// ===== ANO DO COPYRIGHT =====
const copyright = document.getElementById('copyrightYear');
if (copyright) {
  copyright.textContent = `© ${new Date().getFullYear()} Raphaelle Óptica. Todos os direitos reservados.`;
}
