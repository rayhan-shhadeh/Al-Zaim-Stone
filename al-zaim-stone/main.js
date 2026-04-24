/* ═══════════════════════════════════════════════════════════
   AL-ZAIM INDUSTRIAL STONE — main.js
   مصنع الزعيم للحجر الصناعي
   ═══════════════════════════════════════════════════════════ */

'use strict';

/* ─────────────────────────────────────────
   PROJECT DATA
───────────────────────────────────────── */
const PROJECTS = [
  {
    id: 1,
    name: 'منزل آل الريان',
    location: 'جنين',
    locationKey: 'nablus',
    year: '2024',
    image: 'assets/scene1.png',
  },
  {
    id: 2,
    name: 'فيلا المهندس سالم',
    location: 'رام الله',
    locationKey: 'ramallah',
    year: '2024',
    image: 'assets/scene3.png',
  },
  {
    id: 3,
    name: 'منزل أبو إياد',
    location: 'جنين',
    locationKey: 'nablus',
    year: '2023',
    image: 'assets/scene2.png',
  },
  {
    id: 4,
    name: 'منزل عائلة حمدان',
    location: 'جنين',
    locationKey: 'jenin',
    year: '2023',
    image: 'assets/scene1.png',
  },
  {
    id: 5,
    name: 'قصر العائلة الكريم',
    location: 'جنين',
    locationKey: 'nablus',
    year: '2023',
    image: 'assets/scene3.png',
  },
  {
    id: 6,
    name: 'منزل الدكتور عمر',
    location: 'طولكرم',
    locationKey: 'tulkarm',
    year: '2022',
    image: 'assets/scene2.png',
  },
];

const TESTIMONIALS = [
  {
    text: 'مصنع الزعيم غيّر شكل بيتنا بالكامل. الحجر عالي الجودة والعمل كان احترافياً من البداية للنهاية. نشكر الفريق على الالتزام والدقة في التنفيذ.',
    name: 'أحمد الريان',
    location: 'جنين',
    stars: 5,
    initials: 'ر',
  },
  {
    text: 'أفضل قرار اتخذناه لمنزلنا الجديد. الواجهة الحجرية أعطت البيت طابعاً مميزاً لا مثيل له. سنتعامل مع الزعيم دائماً ونرشحهم لكل الأهل والأصدقاء.',
    name: 'عائلة حمدان',
    location: 'جنين',
    stars: 5,
    initials: 'ح',
  },
  {
    text: 'جودة خامات ممتازة وأسعار منافسة. التسليم كان في الوقت المحدد والنتيجة فاقت توقعاتنا. أنصح الجميع بالتعامل مع مصنع الزعيم للحجر الصناعي.',
    name: 'محمود أبو علي',
    location: 'رام الله',
    stars: 5,
    initials: 'م',
  },
];

/* ─────────────────────────────────────────
   STATE
───────────────────────────────────────── */
const state = {
  currentFilter: 'all',
  visibleCount: 6,
  carouselIndex: 0,
  carouselTimer: null,
  lightboxProjectId: null,
};

/* ─────────────────────────────────────────
   UTILITIES
───────────────────────────────────────── */
function qs(sel, ctx) { return (ctx || document).querySelector(sel); }
function qsa(sel, ctx) { return Array.from((ctx || document).querySelectorAll(sel)); }

function debounce(fn, delay) {
  let t;
  return function () {
    clearTimeout(t);
    t = setTimeout(() => fn.apply(this, arguments), delay);
  };
}

function toArabicNumerals(n) {
  return String(n).replace(/[0-9]/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
}

/* ─────────────────────────────────────────
   LOADER  — fixed: guaranteed to complete
───────────────────────────────────────── */
function initLoader() {
  document.body.classList.add('loading');

  const loaderBar = qs('#loaderBar');
  let progress = 0;

  // Animate the bar smoothly over ~1.6 s
  const interval = setInterval(function () {
    // Ease-in acceleration then clamp at 95 until we decide to finish
    progress += (100 - progress) * 0.045;
    if (progress > 95) progress = 95;
    if (loaderBar) loaderBar.style.width = progress + '%';
  }, 30);

  // After assets have had a chance to start loading, finish at 1.8 s
  const LOAD_DURATION = 1800;
  setTimeout(function () {
    clearInterval(interval);
    if (loaderBar) loaderBar.style.width = '100%';
    setTimeout(finishLoader, 260);
  }, LOAD_DURATION);
}

function finishLoader() {
  var loaderEl = qs('#loader');
  if (!loaderEl) return;

  document.body.classList.remove('loading');
  loaderEl.style.transition = 'opacity 0.75s ease';
  loaderEl.style.opacity = '0';
  loaderEl.style.pointerEvents = 'none';

  setTimeout(function () {
    loaderEl.style.display = 'none';
    startApp();
  }, 780);
}

/* ─────────────────────────────────────────
   APP START — called after loader
───────────────────────────────────────── */
function startApp() {
  // Guard: GSAP must be loaded from CDN
  if (typeof gsap === 'undefined') {
    console.error('GSAP not loaded — check CDN links');
    return;
  }
  if (typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }

  initScrollProgress();
  initNavbar();
  initMobileMenu();
  initHeroScrub();
  initAbout();
  initServices();
  initProjects();
  initTestimonials();
  initContact();
  initCursor();
  initSectionReveal();
  initParallax();
  initFooterAnim();
  initLangToggle();

  // Re-calculate positions after all content & fonts load
  window.addEventListener('load', function () {
    if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
  });
}

/* ─────────────────────────────────────────
   SCROLL PROGRESS BAR
───────────────────────────────────────── */
function initScrollProgress() {
  var bar = qs('#scrollProgress');
  if (!bar) return;

  function update() {
    var scrolled = window.scrollY;
    var total = document.documentElement.scrollHeight - window.innerHeight;
    var pct = total > 0 ? scrolled / total : 0;
    bar.style.transform = 'scaleX(' + pct + ')';
    bar.style.transformOrigin = 'left center';
  }

  window.addEventListener('scroll', update, { passive: true });
}

/* ─────────────────────────────────────────
   NAVBAR
───────────────────────────────────────── */
function initNavbar() {
  var navbar = qs('#navbar');
  if (!navbar) return;

  var triggerY = window.innerHeight * 0.12;

  function onScroll() {
    if (window.scrollY > triggerY) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Smooth-scroll anchor links
  qsa('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var href = link.getAttribute('href');
      if (href === '#') return;
      var target = qs(href);
      if (!target) return;
      e.preventDefault();
      var offset = target.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top: offset, behavior: 'smooth' });
      closeMobileMenu();
    });
  });
}

/* ─────────────────────────────────────────
   MOBILE MENU
───────────────────────────────────────── */
function initMobileMenu() {
  var burger  = qs('#hamburger');
  var menu    = qs('#mobileMenu');
  var closeBtn = qs('#mobileClose');

  if (!burger || !menu) return;

  burger.addEventListener('click', function () {
    if (menu.classList.contains('open')) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  });

  if (closeBtn) closeBtn.addEventListener('click', closeMobileMenu);

  // Close on link click
  qsa('.mobile-link').forEach(function (link) {
    link.addEventListener('click', closeMobileMenu);
  });
}

function openMobileMenu() {
  var menu   = qs('#mobileMenu');
  var burger = qs('#hamburger');
  var links  = qsa('.mobile-link');
  if (!menu) return;

  menu.classList.add('open');
  menu.removeAttribute('aria-hidden');
  document.body.classList.add('menu-open');
  burger && burger.classList.add('active');
  burger && burger.setAttribute('aria-expanded', 'true');

  // Stagger link entrance
  gsap.fromTo(links,
    { opacity: 0, y: 24 },
    { opacity: 1, y: 0, duration: 0.45, stagger: 0.07, ease: 'power3.out' }
  );
}

function closeMobileMenu() {
  var menu   = qs('#mobileMenu');
  var burger = qs('#hamburger');
  var links  = qsa('.mobile-link');
  if (!menu) return;

  menu.classList.remove('open');
  menu.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('menu-open');
  burger && burger.classList.remove('active');
  burger && burger.setAttribute('aria-expanded', 'false');

  gsap.set(links, { opacity: 0, y: 24 });
}

/* ─────────────────────────────────────────
   HERO SCRUB  (ported from hero-scrub.tsx)
   Choreography:
     0.00 – 0.15  card: 0.6x → 1x, titles slide out
     0.15 – 0.78  card: 1x → immerse (fills screen)
                  images crossfade scene1→2→3
     0.78 – 1.00  card: immerse → 0.6x, titles return
───────────────────────────────────────── */
function initHeroScrub() {
  var section    = qs('#hero');
  if (!section) return;

  var card       = qs('#heroCard');
  var titleTop   = qs('#heroTitleTop');
  var titleBot   = qs('#heroTitleBottom');
  var scene1     = qs('#heroScene1');
  var scene2     = qs('#heroScene2');
  var scene3     = qs('#heroScene3');
  var scrollHint = qs('#heroScrollHint');

  // Aspect ratio: read from first image when loaded, else 16/9
  var aspect = 16 / 9;
  if (scene1 && scene1.naturalWidth > 0) {
    aspect = scene1.naturalWidth / scene1.naturalHeight;
  }

  var isMobile = window.innerWidth < 768;
  var CARD_START = isMobile ? 0.82 : 0.60;

  function calcImmerseScale() {
    var vw = window.innerWidth;
    var vh = window.innerHeight;
    var cardW = Math.min(vw * 0.96, vh * 0.72 * aspect);
    var cardH = Math.min(vh * 0.72, (vw * 0.96) / aspect);
    if (cardW <= 0 || cardH <= 0) return 1.6;
    return Math.max(vw / cardW, vh / cardH) * 1.04;
  }

  /* ── Entry animation (runs immediately after loader) ── */
  gsap.set(card, { scale: CARD_START, transformOrigin: '50% 50%', opacity: 0, filter: 'brightness(0.8)' });
  gsap.set([titleTop, titleBot], { opacity: 0, filter: 'blur(4px)' });

  var entryTL = gsap.timeline({ delay: 0.2 });
  entryTL
    .to('.hscrub-bg',  { opacity: 1, duration: 1.4, ease: 'power2.out' }, 0)
    .to(card,          { opacity: 1, filter: 'brightness(1)', duration: 1.2, ease: 'power3.out' }, 0.35)
    .to(titleTop,      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.1, ease: 'expo.out',
                         from: { y: 35 } }, 0.45)
    .to(titleBot,      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.1, ease: 'expo.out',
                         from: { y: -35 } }, 0.62);

  if (typeof ScrollTrigger === 'undefined') return;

  /* ── Scroll-driven master timeline ── */
  var master = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: 'top top',
      end: 'bottom bottom',   // 420vh section → 320vh of scroll
      scrub: 0.4,
      invalidateOnRefresh: true,
      onUpdate: function (self) {
        // Map scroll progress to immersion phase (0.15–0.78 → 0..1)
        var p      = self.progress;
        var mapped = Math.max(0, Math.min(1, (p - 0.15) / 0.63));

        // Image crossfade across 3 scenes during immersion
        if (mapped < 0.4) {
          // scene1 → scene2
          var t = mapped / 0.4;
          gsap.set(scene1, { opacity: 1 - t });
          gsap.set(scene2, { opacity: t });
          gsap.set(scene3, { opacity: 0 });
        } else if (mapped < 0.7) {
          // scene2 → scene3
          var t2 = (mapped - 0.4) / 0.3;
          gsap.set(scene1, { opacity: 0 });
          gsap.set(scene2, { opacity: 1 - t2 });
          gsap.set(scene3, { opacity: t2 });
        } else {
          // scene3 stays (including zoom-out phase)
          gsap.set(scene1, { opacity: 0 });
          gsap.set(scene2, { opacity: 0 });
          gsap.set(scene3, { opacity: 1 });
        }

        // Fade scroll hint on first scroll
        if (scrollHint) {
          gsap.set(scrollHint, { opacity: Math.max(0, 1 - p * 20) });
        }
      },
    },
  });

  // 0.00 – 0.15: card 0.6x → 1x, titles slide off screen
  master.to(card, { scale: 1, ease: 'power2.out', duration: 0.15 }, 0);
  master.to(titleTop, {
    x: function () { return window.innerWidth < 768 ? '-72vw' : '-62vw'; },
    letterSpacing: '0.02em',
    ease: 'power2.inOut',
    duration: 0.15,
  }, 0);
  master.to(titleBot, {
    x: function () { return window.innerWidth < 768 ? '72vw' : '62vw'; },
    letterSpacing: '0.02em',
    ease: 'power2.inOut',
    duration: 0.15,
  }, 0);

  // 0.15 – 0.78: card zooms to fill viewport, titles fade out
  master.to(card, {
    scale: function () { return calcImmerseScale(); },
    ease: 'power2.in',
    duration: 0.63,
  }, 0.15);
  master.to(titleTop, { opacity: 0, ease: 'power1.in', duration: 0.22 }, 0.15);
  master.to(titleBot, { opacity: 0, ease: 'power1.in', duration: 0.22 }, 0.15);

  // 0.78 – 1.00: card back to small, titles return
  master.to(card, {
    scale: function () { return CARD_START; },
    ease: 'power3.inOut',
    duration: 0.22,
  }, 0.78);
  master.to(titleTop, {
    x: 0, opacity: 1, letterSpacing: '-0.04em',
    ease: 'power2.inOut', duration: 0.22,
  }, 0.78);
  master.to(titleBot, {
    x: 0, opacity: 1, letterSpacing: '-0.04em',
    ease: 'power2.inOut', duration: 0.22,
  }, 0.78);

  ScrollTrigger.refresh();
}

/* ─────────────────────────────────────────
   ABOUT — count-up stats
───────────────────────────────────────── */
function initAbout() {
  if (typeof ScrollTrigger === 'undefined') return;

  // Slide-in content from right (RTL)
  var content = qs('.about-content');
  if (content) {
    gsap.from(content, {
      x: 50, opacity: 0, duration: 0.9, ease: 'power3.out',
      scrollTrigger: { trigger: '#about', start: 'top 78%', once: true },
    });
  }

  // Count-up on stats
  ScrollTrigger.create({
    trigger: '#about .stats-row',
    start: 'top 82%',
    once: true,
    onEnter: function () {
      qsa('.stat-number').forEach(function (el) {
        var target = parseInt(el.dataset.target || '0', 10);
        var counter = { value: 0 };
        gsap.to(counter, {
          value: target,
          duration: 1.8,
          ease: 'power2.out',
          onUpdate: function () {
            el.textContent = toArabicNumerals(Math.round(counter.value));
          },
        });
      });
    },
  });
}

/* ─────────────────────────────────────────
   SERVICES — stagger cards
───────────────────────────────────────── */
function initServices() {
  if (typeof ScrollTrigger === 'undefined') return;

  ScrollTrigger.create({
    trigger: '#services .services-grid',
    start: 'top 82%',
    once: true,
    onEnter: function () {
      gsap.from('.service-card', {
        y: 40, opacity: 0, duration: 0.65, stagger: 0.09, ease: 'power3.out',
      });
    },
  });
}

/* ─────────────────────────────────────────
   PROJECTS GALLERY
───────────────────────────────────────── */
function renderProjects() {
  var grid = qs('#projectsGrid');
  if (!grid) return;

  var filtered = PROJECTS.filter(function (p) {
    if (state.currentFilter === 'all') return true;
    return p.locationKey === state.currentFilter || p.year === state.currentFilter;
  });

  var visible = filtered.slice(0, state.visibleCount);

  // Build HTML
  grid.innerHTML = visible.map(function (p, idx) {
    return [
      '<article class="project-card"',
      '  role="listitem" tabindex="0"',
      '  data-id="' + p.id + '"',
      '  data-location="' + p.locationKey + '"',
      '  data-year="' + p.year + '"',
      '  aria-label="' + p.name + '">',
      '  <div class="project-card-img-wrap">',
      '    <img class="project-card-img" src="' + p.image + '"',
      '      alt="' + p.name + '" loading="lazy">',
      '  </img>',
      '  <div class="project-card-overlay"></div>',
      '  <div class="project-year-badge" dir="ltr">' + p.year + '</div>',
      '  <div class="project-card-info">',
      '    <h3 class="project-card-name">' + p.name + '</h3>',
      '    <div class="project-card-meta">',
      '      <span class="project-card-location">',
      '        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">',
      '          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>',
      '        </svg>' + p.location,
      '      </span>',
      '    </div>',
      '  </div>',
      '</article>',
    ].join('\n');
  }).join('\n');

  // Attach click handlers
  qsa('.project-card', grid).forEach(function (card) {
    var id = parseInt(card.dataset.id, 10);
    card.addEventListener('click', function () { openLightbox(id); });
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox(id); }
    });
  });

  // Load-more visibility
  var loadBtn = qs('#loadMoreBtn');
  if (loadBtn) {
    var hasMore = filtered.length > state.visibleCount;
    loadBtn.closest('.load-more-wrap').style.display = hasMore ? 'flex' : 'none';
  }

  // Entrance animation
  gsap.from(qsa('.project-card', grid), {
    y: 28, opacity: 0, duration: 0.55, stagger: 0.07, ease: 'power3.out', clearProps: 'all',
  });
}

function initProjects() {
  renderProjects();

  // Filter buttons
  qsa('.filter-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      qsa('.filter-btn').forEach(function (b) {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
      state.currentFilter = btn.dataset.filter;
      state.visibleCount = 6;
      renderProjects();
    });
  });

  // Load more
  var loadBtn = qs('#loadMoreBtn');
  if (loadBtn) {
    loadBtn.addEventListener('click', function () {
      state.visibleCount += 3;
      renderProjects();
    });
  }
}

/* ─────────────────────────────────────────
   LIGHTBOX
───────────────────────────────────────── */
function openLightbox(projectId) {
  var lightbox = qs('#lightbox');
  var project  = PROJECTS.find(function (p) { return p.id === projectId; });
  if (!lightbox || !project) return;

  state.lightboxProjectId = projectId;

  qs('#lightboxImg').src          = project.image;
  qs('#lightboxImg').alt          = project.name;
  qs('#lightboxTitle').textContent = project.name;
  qs('#lightboxMeta').textContent  = project.location + ' · ' + project.year;

  lightbox.removeAttribute('hidden');
  document.body.style.overflow = 'hidden';

  gsap.fromTo(lightbox,
    { opacity: 0 },
    { opacity: 1, duration: 0.3, ease: 'power2.out' }
  );
  gsap.fromTo('.lightbox-container',
    { scale: 0.94, y: 16 },
    { scale: 1, y: 0, duration: 0.38, ease: 'power3.out' }
  );
}

function closeLightbox() {
  var lightbox = qs('#lightbox');
  if (!lightbox) return;

  gsap.to(lightbox, {
    opacity: 0, duration: 0.25, ease: 'power2.in',
    onComplete: function () {
      lightbox.setAttribute('hidden', '');
      document.body.style.overflow = '';
      state.lightboxProjectId = null;
    },
  });
}

function navigateLightbox(dir) {
  var filtered = PROJECTS.filter(function (p) {
    if (state.currentFilter === 'all') return true;
    return p.locationKey === state.currentFilter || p.year === state.currentFilter;
  });
  var idx  = filtered.findIndex(function (p) { return p.id === state.lightboxProjectId; });
  var next = filtered[(idx + dir + filtered.length) % filtered.length];
  if (!next) return;

  var imgEl = qs('#lightboxImg');
  gsap.to(imgEl, {
    opacity: 0, duration: 0.18,
    onComplete: function () {
      state.lightboxProjectId = next.id;
      imgEl.src = next.image;
      imgEl.alt = next.name;
      qs('#lightboxTitle').textContent = next.name;
      qs('#lightboxMeta').textContent  = next.location + ' · ' + next.year;
      gsap.to(imgEl, { opacity: 1, duration: 0.22 });
    },
  });
}

function initLightboxControls() {
  var closeBtn  = qs('#lightboxClose');
  var backdrop  = qs('#lightbox .lightbox-backdrop');
  var prevBtn   = qs('#lightboxPrev');
  var nextBtn   = qs('#lightboxNext');

  closeBtn && closeBtn.addEventListener('click', closeLightbox);
  backdrop && backdrop.addEventListener('click', closeLightbox);
  prevBtn  && prevBtn.addEventListener('click',  function () { navigateLightbox(-1); });
  nextBtn  && nextBtn.addEventListener('click',  function () { navigateLightbox(1); });

  document.addEventListener('keydown', function (e) {
    if (state.lightboxProjectId === null) return;
    if (e.key === 'Escape')      closeLightbox();
    if (e.key === 'ArrowLeft')   navigateLightbox(-1);
    if (e.key === 'ArrowRight')  navigateLightbox(1);
  });
}

/* ─────────────────────────────────────────
   TESTIMONIALS CAROUSEL
───────────────────────────────────────── */
function initTestimonials() {
  var track   = qs('#carouselTrack');
  var dotsEl  = qs('#carouselDots');
  var prevBtn = qs('#carouselPrev');
  var nextBtn = qs('#carouselNext');

  if (!track) return;

  // Render cards
  track.innerHTML = TESTIMONIALS.map(function (t, i) {
    return [
      '<div class="testimonial-card" role="group" aria-label="شهادة ' + (i + 1) + '">',
      '  <span class="testimonial-quote-mark">“</span>',
      '  <p class="testimonial-text">' + t.text + '</p>',
      '  <div class="testimonial-author">',
      '    <div class="testimonial-avatar" aria-hidden="true">' + t.initials + '</div>',
      '    <div class="testimonial-author-info">',
      '      <span class="testimonial-name">' + t.name + '</span>',
      '      <span class="testimonial-location">' + t.location + '</span>',
      '    </div>',
      '    <div class="testimonial-stars" aria-label="' + t.stars + ' نجوم" role="img">',
      '      ' + '★'.repeat(t.stars),
      '    </div>',
      '  </div>',
      '</div>',
    ].join('\n');
  }).join('\n');

  // Render dots
  if (dotsEl) {
    dotsEl.innerHTML = TESTIMONIALS.map(function (_, i) {
      return '<button class="carousel-dot ' + (i === 0 ? 'active' : '') + '"' +
             ' aria-label="الشهادة ' + (i + 1) + '" data-index="' + i + '"></button>';
    }).join('');

    qsa('.carousel-dot', dotsEl).forEach(function (dot) {
      dot.addEventListener('click', function () {
        goToSlide(parseInt(dot.dataset.index, 10));
      });
    });
  }

  function goToSlide(idx) {
    state.carouselIndex = ((idx % TESTIMONIALS.length) + TESTIMONIALS.length) % TESTIMONIALS.length;
    track.style.transform = 'translateX(' + (state.carouselIndex * 100) + '%)';

    qsa('.carousel-dot').forEach(function (d, i) {
      d.classList.toggle('active', i === state.carouselIndex);
    });

    clearInterval(state.carouselTimer);
    startAutoplay();
  }

  function startAutoplay() {
    state.carouselTimer = setInterval(function () {
      goToSlide(state.carouselIndex + 1);
    }, 3800);
  }

  prevBtn && prevBtn.addEventListener('click', function () { goToSlide(state.carouselIndex - 1); });
  nextBtn && nextBtn.addEventListener('click', function () { goToSlide(state.carouselIndex + 1); });

  // Touch/swipe
  var touchX = 0;
  track.addEventListener('touchstart', function (e) { touchX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', function (e) {
    var diff = touchX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) goToSlide(state.carouselIndex + (diff > 0 ? 1 : -1));
  }, { passive: true });

  // Pause on hover
  var wrapper = qs('.carousel-wrapper');
  if (wrapper) {
    wrapper.addEventListener('mouseenter', function () { clearInterval(state.carouselTimer); });
    wrapper.addEventListener('mouseleave', startAutoplay);
  }

  // Start autoplay when section enters view
  if (typeof ScrollTrigger !== 'undefined') {
    ScrollTrigger.create({
      trigger: '#testimonials',
      start: 'top 80%',
      once: true,
      onEnter: function () {
        startAutoplay();
        gsap.from('.testimonial-card', {
          opacity: 0, y: 30, duration: 0.75, ease: 'power3.out',
        });
      },
    });
  } else {
    startAutoplay();
  }
}

/* ─────────────────────────────────────────
   CONTACT FORM
───────────────────────────────────────── */
function initContact() {
  var form       = qs('#contactForm');
  var successMsg = qs('#formSuccess');

  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var nameVal = (form.querySelector('[name="name"]') || {}).value || '';
    if (!nameVal.trim()) {
      form.querySelector('[name="name"]') && form.querySelector('[name="name"]').focus();
      return;
    }

    form.reset();

    if (successMsg) {
      successMsg.removeAttribute('hidden');
      gsap.from(successMsg, { opacity: 0, y: 8, duration: 0.4, ease: 'power2.out' });
      setTimeout(function () {
        gsap.to(successMsg, { opacity: 0, duration: 0.4, onComplete: function () {
          successMsg.setAttribute('hidden', '');
          gsap.set(successMsg, { opacity: 1 });
        }});
      }, 5000);
    }
  });

  if (typeof ScrollTrigger === 'undefined') return;

  gsap.from('.contact-card', {
    y: 30, opacity: 0, duration: 0.65, stagger: 0.12, ease: 'power3.out',
    scrollTrigger: { trigger: '.contact-methods', start: 'top 85%', once: true },
  });

  gsap.from('.form-wrap', {
    y: 40, opacity: 0, duration: 0.8, ease: 'power3.out',
    scrollTrigger: { trigger: '.form-wrap', start: 'top 88%', once: true },
  });
}

/* ─────────────────────────────────────────
   CUSTOM CURSOR — desktop only
───────────────────────────────────────── */
function initCursor() {
  var ring = qs('#cursorRing');
  var dot  = qs('#cursorDot');

  // Only on pointer devices with hover capability
  if (!ring || !dot || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  var mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', function (e) {
    mx = e.clientX;
    my = e.clientY;
    gsap.set(dot, { x: mx, y: my });
  }, { passive: true });

  // Smooth lag for ring
  gsap.ticker.add(function () {
    rx += (mx - rx) * 0.13;
    ry += (my - ry) * 0.13;
    gsap.set(ring, { x: rx, y: ry });
  });

  // Scale up on interactive elements
  qsa('a, button, .project-card, .service-card, .filter-btn').forEach(function (el) {
    el.addEventListener('mouseenter', function () { document.body.classList.add('cursor-hover'); });
    el.addEventListener('mouseleave', function () { document.body.classList.remove('cursor-hover'); });
  });

  document.addEventListener('mouseleave', function () {
    gsap.to([ring, dot], { opacity: 0, duration: 0.25 });
  });
  document.addEventListener('mouseenter', function () {
    gsap.to([ring, dot], { opacity: 1, duration: 0.25 });
  });
}

/* ─────────────────────────────────────────
   SECTION REVEAL ANIMATIONS
───────────────────────────────────────── */
function initSectionReveal() {
  if (typeof ScrollTrigger === 'undefined') return;

  // Heading clip reveal (overflow:hidden + translateY trick)
  qsa('.reveal-heading span').forEach(function (span) {
    gsap.to(span, {
      y: 0, duration: 0.9, ease: 'power3.out',
      scrollTrigger: { trigger: span, start: 'top 90%', once: true },
    });
  });

  // Text fade-in
  qsa('.reveal-text').forEach(function (el) {
    gsap.to(el, {
      opacity: 1, y: 0, duration: 0.75, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 92%', once: true },
    });
  });

  // Eyebrow labels
  qsa('.eyebrow').forEach(function (el) {
    gsap.from(el, {
      opacity: 0, x: 16, duration: 0.65, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 92%', once: true },
    });
  });

  // Section dividers
  qsa('.section-divider').forEach(function (el) {
    gsap.from(el, {
      opacity: 0, scaleX: 0.3, duration: 0.8, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 92%', once: true },
    });
  });
}

/* ─────────────────────────────────────────
   PARALLAX — contact background
───────────────────────────────────────── */
function initParallax() {
  if (typeof ScrollTrigger === 'undefined') return;

  var bg = qs('.contact-parallax-bg');
  if (!bg) return;

  gsap.to(bg, {
    yPercent: -20, ease: 'none',
    scrollTrigger: {
      trigger: '#contact',
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
    },
  });
}

/* ─────────────────────────────────────────
   FOOTER ENTRANCE
───────────────────────────────────────── */
function initFooterAnim() {
  if (typeof ScrollTrigger === 'undefined') return;

  gsap.from('.footer-col', {
    y: 28, opacity: 0, duration: 0.7, stagger: 0.14, ease: 'power3.out',
    scrollTrigger: { trigger: '#footer', start: 'top 90%', once: true },
  });
}

/* ─────────────────────────────────────────
   LANGUAGE TOGGLE (cosmetic)
───────────────────────────────────────── */
function initLangToggle() {
  var toggle = qs('#langToggle');
  if (!toggle) return;

  toggle.addEventListener('click', function () {
    toggle.querySelector('.lang-ar').classList.toggle('active');
    toggle.querySelector('.lang-en').classList.toggle('active');
  });
}

/* ─────────────────────────────────────────
   RESIZE HANDLER
───────────────────────────────────────── */
window.addEventListener('resize', debounce(function () {
  if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
}, 250));

/* ─────────────────────────────────────────
   ENTRY POINT
───────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', function () {
  initLoader();
  initLightboxControls();   // set up before any project is clicked
});
