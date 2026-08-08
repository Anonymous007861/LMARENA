/* ==========================================================================
   PCTO · Elaborato di Maturità — main.js
   Parallax, animazioni allo scroll, contatori, menu mobile, micro-interazioni
   ========================================================================== */
'use strict';

/* ---------- Helpers ---------- */
const $  = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Navbar: stato allo scroll ---------- */
const navbar = $('#navbar');
const toTop  = $('#toTop');
const readingBar = $('#readingBar');

function onScroll() {
  const y = window.scrollY;

  navbar.classList.toggle('scrolled', y > 30);
  toTop.classList.toggle('show', y > 620);

  // barra di avanzamento lettura
  const doc = document.documentElement;
  const max = doc.scrollHeight - window.innerHeight;
  readingBar.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';
}

/* ---------- Menu mobile ---------- */
const burger = $('#navBurger');
const navLinks = $('#navLinks');

burger.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  burger.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', String(open));
});

// chiudi il menu dopo il click su un link
$$('.nav-link', navLinks).forEach(link =>
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  })
);

/* ---------- Scrollspy: link attivo ---------- */
const sections = $$('section[id]');
const navAnchors = $$('.nav-link');

const spy = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const id = entry.target.id;
    navAnchors.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + id));
  });
}, { rootMargin: '-42% 0px -52% 0px' });

sections.forEach(s => spy.observe(s));

/* ---------- Comparsa al passaggio (reveal) ---------- */
const revealer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealer.unobserve(entry.target);
    }
  });
}, { threshold: 0.14, rootMargin: '0px 0px -40px 0px' });

$$('.reveal').forEach(el => revealer.observe(el));

// ritardo a scaglioni per griglie e timeline
$$('.card-grid .reveal, .panel-grid .reveal, .tl-item.reveal, .stats .reveal').forEach((el, i) => {
  el.style.setProperty('--d', `${(i % 6) * 0.08}s`);
});

/* ---------- Barre competenze ---------- */
function animateBars(container) {
  $$('.skill-fill', container).forEach(bar => {
    const width = bar.dataset.width;
    if (!width) return;
    bar.style.width = width + '%';
  });

  $$('.skill-val', container).forEach(val => {
    const target = parseInt(val.dataset.target, 10) || 0;
    let current = 0;
    const step = Math.max(1, Math.round(target / 60));
    const timer = setInterval(() => {
      current = Math.min(target, current + step);
      val.textContent = current + '%';
      if (current >= target) clearInterval(timer);
    }, 18);
  });
}

const barsObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateBars(entry.target);
      barsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

$$('#competenze .panel, #conclusione .panel').forEach(p => barsObserver.observe(p));

/* ---------- Punti soft skills ---------- */
$$('.dots').forEach(dots => {
  const level = parseInt(dots.dataset.level, 10) || 0;
  dots.querySelectorAll('span').forEach((dot, i) => {
    if (i < level) dot.classList.add('on');
  });
});

/* ---------- Contatori statistiche ---------- */
function animateCounter(el) {
  const target = parseInt(el.dataset.count, 10) || 0;
  let current = 0;
  const step = Math.max(1, Math.round(target / 70));
  const timer = setInterval(() => {
    current = Math.min(target, current + step);
    el.textContent = current;
    if (current >= target) clearInterval(timer);
  }, 16);
}

const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.6 });

$$('.stat-num[data-count]').forEach(n => counterObserver.observe(n));

/* ---------- Parallax ---------- */
const heroBg = $('#heroBg');
const parallaxEls = $$('[data-parallax]');

if (!reducedMotion) {
  let ticking = false;

  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;

      // sfondo hero: scala + traslazione lenta
      if (heroBg) {
        heroBg.style.transform = `scale(1.08) translateY(${y * 0.16}px)`;
      }

      parallaxEls.forEach(el => {
        const speed = parseFloat(el.dataset.parallax) || 0;
        el.style.transform = `translateY(${y * speed}px)`;
      });

      onScroll();
      ticking = false;
    });
  }, { passive: true });
} else {
  window.addEventListener('scroll', onScroll, { passive: true });
}
onScroll();

/* ---------- Micro-interazione: tilt sulla card hero ---------- */
const heroCard = $('#heroVisual');
if (heroCard && !reducedMotion && window.matchMedia('(pointer: fine)').matches) {
  heroCard.addEventListener('mousemove', e => {
    const rect = heroCard.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    heroCard.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${y * -7}deg)`;
  });
  heroCard.addEventListener('mouseleave', () => {
    heroCard.style.transform = 'perspective(900px) rotateY(0) rotateX(0)';
  });
}

/* ---------- Scroll fluido con offset navbar (fallback) ---------- */
$$('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = $(anchor.getAttribute('href'));
    if (!target) return;
    // lascia fare a CSS scroll-behavior; qui solo per vecchi browser
    if (!('scrollBehavior' in document.documentElement.style)) {
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ---------- Torna su ---------- */
toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
