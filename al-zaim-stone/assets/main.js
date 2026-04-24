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
    image: 'assets/projects/house1.jpg',
    description: 'واجهة حجرية فاخرة بتصميم كلاسيكي أصيل',
  },
  {
    id: 2,
    name: 'فيلا المهندس سالم',
    location: 'رام الله',
    locationKey: 'ramallah',
    year: '2024',
    image: 'assets/projects/house21.jpg',
    description: 'مشروع متكامل من الحجر الصناعي المرصوف',
  },
  {
    id: 3,
    name: 'منزل أبو إياد',
    location: 'جنين',
    locationKey: 'nablus',
    year: '2023',
    image: 'assets/projects/house41.jpg',
    description: 'تفاصيل حرفية دقيقة في كل حجر',
  },
  {
    id: 4,
    name: 'منزل عائلة حمدان',
    location: 'جنين',
    locationKey: 'jenin',
    year: '2023',
    image: 'assets/projects/house51.jpg',
    description: 'واجهة تجمع بين الأصالة والحداثة',
  },
  {
    id: 5,
    name: 'قصر العائلة الكريم',
    location: 'جنين',
    locationKey: 'nablus',
    year: '2023',
    image: 'assets/projects/house1.jpg',
    description: 'مشروع فاخر يجسد روح الحجر الفلسطيني',
  },
  {
    id: 6,
    name: 'منزل الدكتور عمر',
    location: 'طولكرم',
    locationKey: 'tulkarm',
    year: '2022',
    image: 'assets/projects/house2.jpg',
    description: 'تصميم عصري بلمسة تراثية أصيلة',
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
  lightboxProject: null,
  isLoaded: false,
};

/* ─────────────────────────────────────────
   UTILITIES
───────────────────────────────────────── */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

function debounce(fn, delay) {
  let t;
  return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), delay); };
}

function arabicNumerals(n) {
  return String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
}

/* ─────────────────────────────────────────
   LOADER
───────────────────────────────────────── */
function initLoader() {
  document.body.classList.add('loading');
  const loaderEl = $('#loader');
  const barEl    = $('#loaderBar');
  const imgs     = $$('link[rel="preload"][as="image"]');

  let progress = 0;
  const target = 100;
  const duration = 1800;
  const startTime = performance.now();

  function tick(now) {
    const elapsed = now - startTime;
    progress = Math.min(elapsed / duration * 100, 100);
    if (barEl) barEl.style.width = progress + '%';

    if (progress < 100) {
      requestAnimationFrame(tick);
    } else {
      setTimeout(finishLoader, 180);
    }
  }

  requestAnimationFrame(tick);
}

function finishLoader() {
  const loaderEl = $('#loader');
  if (!loaderEl) return;

  loaderEl.classList.add('fade-out');
  document.body.classList.remove('loading');

  setTimeout(() => {
    loaderEl.style.display = 'none';
    state.isLoaded = true;
    onLoaderComplete();
  }, 820);
}

function onLoaderComplete() {
  gsap.registerPlugin(ScrollTrigger);
  initScrollProgress();
  initHero();
  initNavbar();
  initAbout();
  initServices();
  initProjects();
  initTestimonials();
  initContact();
  initCursor();
  initMobileMenu();
  initSectionReveal();
  initParallax();
  initFooter();

  // Refresh ScrollTrigger after all images load
  window.addEventListener('load', () => {
    ScrollTrigger.refresh();
  });
}

/* ─────────────────────────────────────────
   SCROLL PROGRESS BAR
───────────────────────────────────────── */
function initScrollProgress() {
  const bar = $('#scrollProgress');
  if (!bar) return;

  function update() {
    const scrollTop = window.scrollY;
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const p = docH > 0 ? scrollTop / docH : 0;
    bar.style.transform = `scaleX(${p})`;
  }

  window.addEventListener('scroll', update, { passive: true });
}

/* ─────────────────────────────────────────
   HERO — CINEMATIC SCROLL
───────────────────────────────────────── */
function initHero() {
  const hero      = $('#hero');
  const scene1    = $('.scene-1');
  const scene2    = $('.scene-2');
  const scene3    = $('.scene-3');
  const heroText  = $('.hero-text-wrap');
  const scrollInd = $('.scroll-indicator');

  if (!hero) return;

  // — Entrance animation on page load —
  const entranceTL = gsap.timeline({ defaults: { ease: 'power3.out' } });
  entranceTL
    .to('.hero-eyebrow',    { opacity: 1, y: 0, duration: 0.9 },             0.1)
    .to('.hero-title',      { opacity: 1, y: 0, duration: 1.0 },             0.35)
    .to('.hero-tagline',    { opacity: 1, y: 0, duration: 0.9 },             0.65)
    .to('.hero-en-block',   { opacity: 1, y: 0, duration: 0.8 },             0.8)
    .to('.hero-cta',        { opacity: 1, y: 0, duration: 0.8 },             1.0)
    .to('.scroll-indicator',{ opacity: 1, duration: 0.7 },                    1.4);

  // — Scroll-driven scene crossfade —
  // #hero is 300vh; .hero-inner is sticky.
  // Timeline maps 0→1 to 0→300vh of scroll.
  const crossfadeTL = gsap.timeline({
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1.8,
    },
    defaults: { ease: 'none' },
  });

  crossfadeTL
    // 0–10%: hero text fades out
    .to(heroText,   { opacity: 0, y: -24, duration: 0.10 }, 0)
    // 10–15%: scroll indicator fades out
    .to(scrollInd,  { opacity: 0, duration: 0.05 }, 0.05)
    // 25–40%: scene 1 → scene 2
    .to(scene1,     { opacity: 0, duration: 0.15 }, 0.25)
    .to(scene2,     { opacity: 1, duration: 0.15 }, 0.25)
    // 55–70%: scene 2 → fade out
    .to(scene2,     { opacity: 0, duration: 0.15 }, 0.55)
    // 65–80%: scene 3 fades in
    .to(scene3,     { opacity: 1, duration: 0.15 }, 0.65)
    // hold until 100%
    .to({},         { duration: 0.20 }, 0.80);
}

/* ─────────────────────────────────────────
   NAVBAR
───────────────────────────────────────── */
function initNavbar() {
  const navbar = $('#navbar');
  if (!navbar) return;

  const heroH = window.innerHeight;

  function onScroll() {
    if (window.scrollY > heroH * 0.12) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Smooth scroll for nav links
  $$('#navbar .nav-links a, #mobileMenu .mobile-link, footer a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const target = $(href);
        if (target) {
          const offset = target.getBoundingClientRect().top + window.scrollY - 80;
          window.scrollTo({ top: offset, behavior: 'smooth' });
        }
        // Close mobile menu if open
        closeMobileMenu();
      }
    });
  });
}

/* ─────────────────────────────────────────
   MOBILE MENU
───────────────────────────────────────── */
function initMobileMenu() {
  const burger     = $('#hamburger');
  const menu       = $('#mobileMenu');
  const closeBtn   = $('#mobileClose');
  const links      = $$('.mobile-link');

  if (!burger || !menu) return;

  burger.addEventListener('click', () => {
    const isOpen = menu.classList.contains('open');
    if (isOpen) closeMobileMenu(); else openMobileMenu();
  });

  closeBtn && closeBtn.addEventListener('click', closeMobileMenu);

  // Stagger links in on open
  function openMobileMenu() {
    menu.classList.add('open');
    menu.removeAttribute('aria-hidden');
    document.body.classList.add('menu-open');
    burger.classList.add('active');
    burger.setAttribute('aria-expanded', 'true');

    gsap.to(links, {
      opacity: 1,
      y: 0,
      duration: 0.5,
      stagger: 0.08,
      ease: 'power3.out',
    });
  }

  window.openMobileMenu = openMobileMenu;
}

function closeMobileMenu() {
  const menu   = $('#mobileMenu');
  const burger = $('#hamburger');
  const links  = $$('.mobile-link');

  if (!menu) return;
  menu.classList.remove('open');
  menu.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('menu-open');
  burger && burger.classList.remove('active');
  burger && burger.setAttribute('aria-expanded', 'false');

  gsap.set(links, { opacity: 0, y: 20 });
}

/* ─────────────────────────────────────────
   ABOUT — SCROLL ANIMATIONS
───────────────────────────────────────── */
function initAbout() {
  // Animated count-up stats
  const statNumbers = $$('.stat-number');

  ScrollTrigger.create({
    trigger: '#about .stats-row',
    start: 'top 80%',
    once: true,
    onEnter() {
      statNumbers.forEach(el => {
        const target = parseInt(el.dataset.target || '0', 10);
        gsap.to({ value: 0 }, {
          value: target,
          duration: 1.8,
          ease: 'power2.out',
          onUpdate() {
            el.textContent = arabicNumerals(Math.round(this.targets()[0].value));
          },
        });
      });
    },
  });

  // Slide-in from right (RTL)
  const aboutContent = $('.about-content');
  if (aboutContent) {
    gsap.from(aboutContent, {
      x: 60,
      opacity: 0,
      duration: 1.0,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '#about',
        start: 'top 75%',
        once: true,
      },
    });
  }
}

/* ─────────────────────────────────────────
   SERVICES — STAGGER CARDS
───────────────────────────────────────── */
function initServices() {
  const cards = $$('.service-card');

  ScrollTrigger.create({
    trigger: '#services .services-grid',
    start: 'top 80%',
    once: true,
    onEnter() {
      gsap.from(cards, {
        y: 40,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
      });
    },
  });
}

/* ─────────────────────────────────────────
   PROJECTS GALLERY
───────────────────────────────────────── */
function renderProjects() {
  const grid = $('#projectsGrid');
  if (!grid) return;

  const filtered = PROJECTS.filter(p => {
    if (state.currentFilter === 'all') return true;
    return p.locationKey === state.currentFilter || p.year === state.currentFilter;
  });

  const visible = filtered.slice(0, state.visibleCount);

  grid.innerHTML = '';
  visible.forEach((project, idx) => {
    const card = document.createElement('article');
    card.className = 'project-card';
    card.setAttribute('role', 'listitem');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', project.name);
    card.dataset.id = project.id;
    card.dataset.location = project.locationKey;
    card.dataset.year = project.year;

    card.innerHTML = `
      <div class="project-card-img-wrap">
        <img
          class="project-card-img"
          src="${project.image}"
          alt="${project.name}"
          loading="lazy"
          onerror="this.style.display='none'"
        >
        <div class="project-placeholder" aria-hidden="true">
          <div class="project-placeholder-icon">
            <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1">
              <rect x="4" y="4" width="40" height="40" rx="2"/>
              <path d="M4 30l12-10 8 8 8-12 12 14"/>
              <circle cx="18" cy="16" r="3"/>
            </svg>
          </div>
          <span class="project-placeholder-text">صور قريباً</span>
        </div>
      </div>
      <div class="project-card-overlay"></div>
      <div class="project-year-badge" dir="ltr">${project.year}</div>
      <div class="project-card-info">
        <h3 class="project-card-name">${project.name}</h3>
        <div class="project-card-meta">
          <span class="project-card-location">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
            </svg>
            ${project.location}
          </span>
        </div>
      </div>
    `;

    card.addEventListener('click', () => openLightbox(project));
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(project);
      }
    });

    grid.appendChild(card);
  });

  // Show/hide Load More
  const loadMoreBtn = $('#loadMoreBtn');
  if (loadMoreBtn) {
    const hasMore = filtered.length > state.visibleCount;
    loadMoreBtn.parentElement.style.display = hasMore ? 'flex' : 'none';
  }

  // Stagger animate new cards
  gsap.from($$('.project-card', grid), {
    y: 30,
    opacity: 0,
    duration: 0.55,
    stagger: 0.07,
    ease: 'power3.out',
    clearProps: 'all',
  });
}

function initProjects() {
  renderProjects();

  // Filter buttons
  $$('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('.filter-btn').forEach(b => {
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
  const loadMoreBtn = $('#loadMoreBtn');
  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
      state.visibleCount += 3;
      renderProjects();
    });
  }

  // Project cards ScrollTrigger (for first render)
  ScrollTrigger.create({
    trigger: '#projects',
    start: 'top 80%',
    once: true,
    onEnter() { /* initial animation handled in renderProjects */ },
  });
}

/* ─────────────────────────────────────────
   LIGHTBOX
───────────────────────────────────────── */
function openLightbox(project) {
  const lightbox  = $('#lightbox');
  const img       = $('#lightboxImg');
  const title     = $('#lightboxTitle');
  const meta      = $('#lightboxMeta');

  if (!lightbox) return;
  state.lightboxProject = project;

  img.src = project.image;
  img.alt = project.name;
  title.textContent = project.name;
  meta.textContent  = `${project.location} · ${project.year}`;

  lightbox.removeAttribute('hidden');
  document.body.style.overflow = 'hidden';

  gsap.fromTo(lightbox,
    { opacity: 0 },
    { opacity: 1, duration: 0.35, ease: 'power2.out' }
  );
  gsap.fromTo('.lightbox-container',
    { scale: 0.95, y: 20 },
    { scale: 1, y: 0, duration: 0.4, ease: 'power3.out' }
  );

  lightbox.focus();
}

function closeLightbox() {
  const lightbox = $('#lightbox');
  if (!lightbox) return;

  gsap.to(lightbox, {
    opacity: 0,
    duration: 0.3,
    ease: 'power2.in',
    onComplete() {
      lightbox.setAttribute('hidden', '');
      document.body.style.overflow = '';
      state.lightboxProject = null;
    },
  });
}

function initLightboxControls() {
  $('#lightboxClose') && $('#lightboxClose').addEventListener('click', closeLightbox);
  $('#lightbox .lightbox-backdrop') && ($('#lightbox .lightbox-backdrop').addEventListener('click', closeLightbox));

  // Keyboard
  document.addEventListener('keydown', e => {
    if (!state.lightboxProject) return;
    if (e.key === 'Escape') closeLightbox();
  });

  // Prev/Next (navigate through visible cards)
  const prevBtn = $('#lightboxPrev');
  const nextBtn = $('#lightboxNext');

  function navigateLightbox(dir) {
    if (!state.lightboxProject) return;
    const filtered = PROJECTS.filter(p => {
      if (state.currentFilter === 'all') return true;
      return p.locationKey === state.currentFilter || p.year === state.currentFilter;
    });
    const idx = filtered.findIndex(p => p.id === state.lightboxProject.id);
    const next = filtered[(idx + dir + filtered.length) % filtered.length];
    if (next) {
      state.lightboxProject = next;
      const img = $('#lightboxImg');
      const title = $('#lightboxTitle');
      const meta = $('#lightboxMeta');
      gsap.to(img, { opacity: 0, duration: 0.2, onComplete() {
        img.src = next.image;
        img.alt = next.name;
        title.textContent = next.name;
        meta.textContent = `${next.location} · ${next.year}`;
        gsap.to(img, { opacity: 1, duration: 0.25 });
      }});
    }
  }

  prevBtn && prevBtn.addEventListener('click', () => navigateLightbox(-1));
  nextBtn && nextBtn.addEventListener('click', () => navigateLightbox(1));
}

/* ─────────────────────────────────────────
   TESTIMONIALS CAROUSEL
───────────────────────────────────────── */
function initTestimonials() {
  const track   = $('#carouselTrack');
  const dotsEl  = $('#carouselDots');
  const prevBtn = $('#carouselPrev');
  const nextBtn = $('#carouselNext');

  if (!track) return;

  // Render cards
  track.innerHTML = TESTIMONIALS.map((t, i) => `
    <div class="testimonial-card" role="group" aria-label="شهادة ${i + 1}">
      <span class="testimonial-quote-mark">"</span>
      <p class="testimonial-text">${t.text}</p>
      <div class="testimonial-author">
        <div class="testimonial-avatar" aria-hidden="true">${t.initials}</div>
        <div class="testimonial-author-info">
          <span class="testimonial-name">${t.name}</span>
          <span class="testimonial-location">${t.location}</span>
        </div>
        <div class="testimonial-stars" aria-label="${t.stars} نجوم" role="img">
          ${'★'.repeat(t.stars)}
        </div>
      </div>
    </div>
  `).join('');

  // Render dots
  if (dotsEl) {
    dotsEl.innerHTML = TESTIMONIALS.map((_, i) => `
      <button class="carousel-dot ${i === 0 ? 'active' : ''}"
              aria-label="الانتقال إلى الشهادة ${i + 1}"
              data-index="${i}">
      </button>
    `).join('');

    $$('.carousel-dot', dotsEl).forEach(dot => {
      dot.addEventListener('click', () => goToSlide(parseInt(dot.dataset.index, 10)));
    });
  }

  function goToSlide(idx) {
    state.carouselIndex = (idx + TESTIMONIALS.length) % TESTIMONIALS.length;
    track.style.transform = `translateX(${state.carouselIndex * 100}%)`;

    $$('.carousel-dot').forEach((d, i) => {
      d.classList.toggle('active', i === state.carouselIndex);
    });

    resetCarouselTimer();
  }

  prevBtn && prevBtn.addEventListener('click', () => goToSlide(state.carouselIndex - 1));
  nextBtn && nextBtn.addEventListener('click', () => goToSlide(state.carouselIndex + 1));

  // Touch/swipe support
  let touchStartX = 0;
  track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) goToSlide(state.carouselIndex + (diff > 0 ? 1 : -1));
  }, { passive: true });

  // Auto-play
  function startTimer() {
    state.carouselTimer = setInterval(() => {
      goToSlide(state.carouselIndex + 1);
    }, 3500);
  }

  function resetCarouselTimer() {
    clearInterval(state.carouselTimer);
    startTimer();
  }

  // Pause on hover
  const carouselWrapper = $('.carousel-wrapper');
  carouselWrapper && carouselWrapper.addEventListener('mouseenter', () => clearInterval(state.carouselTimer));
  carouselWrapper && carouselWrapper.addEventListener('mouseleave', startTimer);

  // Start
  ScrollTrigger.create({
    trigger: '#testimonials',
    start: 'top 80%',
    once: true,
    onEnter: startTimer,
  });

  // Entrance animation
  gsap.from('.testimonial-card', {
    opacity: 0,
    y: 30,
    duration: 0.8,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '#testimonials',
      start: 'top 80%',
      once: true,
    },
  });
}

/* ─────────────────────────────────────────
   CONTACT FORM
───────────────────────────────────────── */
function initContact() {
  const form       = $('#contactForm');
  const successMsg = $('#formSuccess');
  const submitBtn  = $('#formSubmitBtn');

  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();

    const name    = form.querySelector('[name="name"]').value.trim();
    const phone   = form.querySelector('[name="phone"]').value.trim();
    const message = form.querySelector('[name="message"]').value.trim();

    if (!name) {
      form.querySelector('[name="name"]').focus();
      return;
    }

    // Animate button
    gsap.to(submitBtn, { scale: 0.97, duration: 0.1, yoyo: true, repeat: 1 });

    // Show success
    setTimeout(() => {
      form.reset();
      if (successMsg) {
        successMsg.removeAttribute('hidden');
        gsap.from(successMsg, { opacity: 0, y: 10, duration: 0.4, ease: 'power2.out' });
      }
    }, 400);
  });

  // Contact methods entrance
  gsap.from('.contact-card', {
    y: 30,
    opacity: 0,
    duration: 0.65,
    stagger: 0.12,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.contact-methods',
      start: 'top 85%',
      once: true,
    },
  });

  // Form entrance
  gsap.from('.form-wrap', {
    y: 40,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.form-wrap',
      start: 'top 85%',
      once: true,
    },
  });
}

/* ─────────────────────────────────────────
   CUSTOM CURSOR
───────────────────────────────────────── */
function initCursor() {
  const ring    = $('#cursorRing');
  const dot     = $('#cursorDot');
  const isTouch = window.matchMedia('(max-width: 1024px)').matches || 'ontouchstart' in window;

  if (!ring || !dot || isTouch) return;

  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    gsap.set(dot, { x: mouseX, y: mouseY });
  }, { passive: true });

  // Smooth follow for ring
  gsap.ticker.add(() => {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    gsap.set(ring, { x: ringX, y: ringY });
  });

  // Hover state on clickable elements
  const hoverEls = $$('a, button, .project-card, .service-card, .filter-btn, input, textarea');
  hoverEls.forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });

  // Hide on mouse leave
  document.addEventListener('mouseleave', () => {
    gsap.to([ring, dot], { opacity: 0, duration: 0.3 });
  });
  document.addEventListener('mouseenter', () => {
    gsap.to([ring, dot], { opacity: 1, duration: 0.3 });
  });
}

/* ─────────────────────────────────────────
   SECTION REVEAL ANIMATIONS
───────────────────────────────────────── */
function initSectionReveal() {
  // Heading clip reveal
  $$('.reveal-heading span').forEach(span => {
    gsap.to(span, {
      y: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: span,
        start: 'top 88%',
        once: true,
      },
    });
  });

  // Text fade-in
  $$('.reveal-text').forEach((el, i) => {
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 0.75,
      ease: 'power3.out',
      delay: i * 0.08,
      scrollTrigger: {
        trigger: el,
        start: 'top 90%',
        once: true,
      },
    });
  });

  // Eyebrow labels
  $$('.eyebrow').forEach(el => {
    gsap.from(el, {
      opacity: 0,
      x: 20,
      duration: 0.7,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 90%',
        once: true,
      },
    });
  });

  // Section dividers
  $$('.section-divider').forEach(el => {
    gsap.from(el, {
      opacity: 0,
      scaleX: 0.4,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 90%',
        once: true,
      },
    });
  });
}

/* ─────────────────────────────────────────
   PARALLAX — Contact background
───────────────────────────────────────── */
function initParallax() {
  const contactBg = $('.contact-parallax-bg');
  if (!contactBg) return;

  gsap.to(contactBg, {
    yPercent: -25,
    ease: 'none',
    scrollTrigger: {
      trigger: '#contact',
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
    },
  });
}

/* ─────────────────────────────────────────
   LANGUAGE TOGGLE (cosmetic)
───────────────────────────────────────── */
function initLangToggle() {
  const toggle = $('#langToggle');
  if (!toggle) return;

  toggle.addEventListener('click', () => {
    const ar = toggle.querySelector('.lang-ar');
    const en = toggle.querySelector('.lang-en');
    ar.classList.toggle('active');
    en.classList.toggle('active');
    // Future: implement full bilingual toggle here
  });
}

/* ─────────────────────────────────────────
   FOOTER ENTRANCE
───────────────────────────────────────── */
function initFooter() {
  gsap.from('.footer-col', {
    y: 30,
    opacity: 0,
    duration: 0.7,
    stagger: 0.15,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '#footer',
      start: 'top 90%',
      once: true,
    },
  });
}

/* ─────────────────────────────────────────
   RESIZE HANDLER
───────────────────────────────────────── */
const onResize = debounce(() => {
  ScrollTrigger.refresh();
}, 250);

window.addEventListener('resize', onResize);

/* ─────────────────────────────────────────
   ENTRY POINT
───────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initLightboxControls();
  initLangToggle();
});
