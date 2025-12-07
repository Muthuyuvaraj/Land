
/*
  Combined site script (merged & cleaned)
  - Swiper init (safe) for .myServicesSwiper, .mySwiper, .testimonialSwiper
  - Search bar open/close + Enter to search + Esc to close
  - Mobile nav toggle
  - --header-height calculation for full-screen sections
  - click-outside, Esc, orientationchange handlers
  - stops Swiper autoplay on first user click/touch (per your spec)
*/
document.addEventListener('DOMContentLoaded', () => {
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from((ctx || document).querySelectorAll(sel));

  /* --------------------------
     Header height / CSS variable
  -------------------------- */
  const topHeader = $('.top-header');
  const navbar = $('.navbar');

  function setHeaderHeight() {
    const headerH = (topHeader ? topHeader.getBoundingClientRect().height : 0)
                  + (navbar ? navbar.getBoundingClientRect().height : 0);
    document.documentElement.style.setProperty('--header-height', Math.round(headerH) + 'px');
  }
  // initial set + resize debounce
  setHeaderHeight();
  window.addEventListener('resize', () => { clearTimeout(window.__headerT); window.__headerT = setTimeout(setHeaderHeight, 120); });

  // Observe changes to header/nav (fonts, content)
  if (typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver(setHeaderHeight);
    if (topHeader) ro.observe(topHeader);
    if (navbar) ro.observe(navbar);
  }

  /* --------------------------
     Swiper initialization (safe)
     - services: .myServicesSwiper (autoplay left->right)
     - generic: .mySwiper (fallback)
     - testimonial: .testimonialSwiper
     Stops autoplay when the user clicks or touches the carousel (once).
  -------------------------- */
  if (typeof Swiper !== 'undefined') {
    try {
      // Generic mySwiper (testimonials - one at a time)
      if (document.querySelector('.mySwiper')) {
        const s = new Swiper('.mySwiper', {
          loop: true,
          spaceBetween: 30,
          slidesPerView: 1,
          grabCursor: true,
          autoplay: { delay: 5000, disableOnInteraction: false },
          navigation: { nextEl: '.mySwiper .swiper-button-next', prevEl: '.mySwiper .swiper-button-prev' },
          pagination: {
            el: '.mySwiper .swiper-pagination',
            clickable: true
          },
          effect: 'slide',
          speed: 600
        });
        const stopS = () => { if (s?.autoplay?.running) s.autoplay.stop(); s.el.removeEventListener('click', stopS); s.el.removeEventListener('touchstart', stopS); };
        s.el.addEventListener('click', stopS, { once: true, passive: true });
        s.el.addEventListener('touchstart', stopS, { once: true, passive: true });
      }

      // Services swiper (myServicesSwiper)
      // Services swiper (myServicesSwiper)
// SERVICES Swiper init — forced slides-per-view behavior
(function () {
  const servicesEl = document.querySelector('.myServicesSwiper');
  if (!servicesEl || typeof Swiper === 'undefined') return;

  // destroy previous swiper instance if it exists (safe re-init)
  if (servicesEl.swiper) {
    try { servicesEl.swiper.destroy(true, true); } catch (e) { /* ignore */ }
  }

  const servicesSwiper = new Swiper(servicesEl, {
    loop: true,
    speed: 700,
    spaceBetween: 30,
    slidesPerView: 1,
    centeredSlides: false,
    grabCursor: true,
    autoplay: {
      delay: 2000,
      disableOnInteraction: false
    },
    navigation: {
      nextEl: '.myServicesSwiper .swiper-button-next',
      prevEl: '.myServicesSwiper .swiper-button-prev'
    },
    pagination: {
      el: '.myServicesSwiper .swiper-pagination',
      clickable: true
    },
    breakpoints: {
      640: { slidesPerView: 1, spaceBetween: 20 },
      768: { slidesPerView: 2, spaceBetween: 24 },
      1024: { slidesPerView: 3, spaceBetween: 30 }
    },
    on: {
      init() { /* reveal active slides visually */ },
      slideChange() { /* kept for extensibility */ }
    }
  });

  // stop autoplay on first user click/touch
  const stopAuto = () => { if (servicesSwiper && servicesSwiper.autoplay && servicesSwiper.autoplay.running) servicesSwiper.autoplay.stop(); servicesEl.removeEventListener('click', stopAuto); servicesEl.removeEventListener('touchstart', stopAuto); };
  servicesEl.addEventListener('click', stopAuto, { once: true, passive: true });
  servicesEl.addEventListener('touchstart', stopAuto, { once: true, passive: true });

  // optional: pause on mouseenter
  servicesEl.addEventListener('mouseenter', () => { try { if (servicesSwiper && servicesSwiper.autoplay && servicesSwiper.autoplay.running) servicesSwiper.autoplay.pause(); } catch (e) {} });
  servicesEl.addEventListener('mouseleave', () => { try { if (servicesSwiper && servicesSwiper.params.autoplay && !servicesSwiper.autoplay.running) servicesSwiper.autoplay.start(); } catch (e) {} });

})();




      // Testimonials swiper (optional)
      if (document.querySelector('.testimonialSwiper')) {
        const t = new Swiper('.testimonialSwiper', {
          loop: true,
          slidesPerView: 1,
          spaceBetween: 16,
          autoplay: { delay: 4200, disableOnInteraction: false },
          navigation: { nextEl: '.testimonialSwiper .swiper-button-next', prevEl: '.testimonialSwiper .swiper-button-prev' },
          breakpoints: { 768: { slidesPerView: 2 } }
        });
        const stopT = () => { if (t?.autoplay?.running) t.autoplay.stop(); t.el.removeEventListener('click', stopT); t.el.removeEventListener('touchstart', stopT); };
        t.el.addEventListener('click', stopT, { once: true, passive: true });
        t.el.addEventListener('touchstart', stopT, { once: true, passive: true });
      }
    } catch (err) {
      // eslint-disable-next-line no-console
      console.warn('Swiper init failed:', err);
    }
  } else {
    // eslint-disable-next-line no-console
    console.warn('Swiper library not detected — skipping Swiper initialization.');
  }

  /* --------------------------
     Search bar behavior
     expects: #searchIcon, #closeSearch, #searchBar, #searchInput, #searchBtn
  -------------------------- */
  const searchIcon = $('#searchIcon');
  const closeSearch = $('#closeSearch');
  const searchBar = $('#searchBar');
  const searchInput = $('#searchInput');
  const searchBtn = $('#searchBtn');

  function openSearch() {
    if (!searchBar) return;
    searchBar.classList.add('active');
    if (searchInput) searchInput.focus({ preventScroll: true });
  }
  function closeSearchBar() {
    if (!searchBar) return;
    searchBar.classList.remove('active');
    if (searchInput) searchInput.value = '';
  }

  if (searchIcon) searchIcon.addEventListener('click', (e) => { e.stopPropagation(); openSearch(); });
  if (closeSearch) closeSearch.addEventListener('click', (e) => { e.stopPropagation(); closeSearchBar(); });

  if (searchBtn && searchInput) {
    searchBtn.addEventListener('click', (e) => {
      const q = (searchInput.value || '').trim();
      if (!q) return;
      // Default: site-limited Google search — replace site with your domain
      const site = 'cartospatial.example';
      window.open(`https://www.google.com/search?q=site:${encodeURIComponent(site)}+${encodeURIComponent(q)}`, '_blank');
    });
    searchInput.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter') { ev.preventDefault(); searchBtn.click(); }
      else if (ev.key === 'Escape') { closeSearchBar(); }
    });
  } else if (searchInput) {
    searchInput.addEventListener('keydown', (ev) => { if (ev.key === 'Escape') closeSearchBar(); });
  }

  // close search when clicking outside
  document.addEventListener('click', (ev) => {
    if (!searchBar) return;
    const t = ev.target;
    if (searchBar.classList.contains('active') && !searchBar.contains(t) && !(searchIcon && searchIcon.contains(t))) {
      closeSearchBar();
    }
  }, { passive: true });

  /* --------------------------
     Mobile nav toggle
     expects: .nav-toggle and .nav-links
  -------------------------- */
  const navToggle = $('.nav-toggle');
  const navLinks = $('.nav-links');

  function openMobileNav() {
    if (!navLinks) return;
    navLinks.style.display = 'flex';
    navLinks.style.flexDirection = 'column';
    navLinks.style.position = 'absolute';
    navLinks.style.top = '100%';
    navLinks.style.right = '12px';
    navLinks.style.background = '#071c34';
    navLinks.style.padding = '12px';
    navLinks.style.borderRadius = '8px';
    navLinks.style.boxShadow = '0 8px 20px rgba(2,6,23,0.2)';
    if (navToggle) navToggle.setAttribute('aria-expanded', 'true');
    setTimeout(setHeaderHeight, 60);
  }
  function closeMobileNav() {
    if (!navLinks) return;
    navLinks.style.display = '';
    navLinks.style.flexDirection = '';
    navLinks.style.position = '';
    navLinks.style.top = '';
    navLinks.style.right = '';
    navLinks.style.background = '';
    navLinks.style.padding = '';
    navLinks.style.borderRadius = '';
    navLinks.style.boxShadow = '';
    if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
    setTimeout(setHeaderHeight, 60);
  }

  if (navToggle) {
    navToggle.addEventListener('click', (ev) => {
      ev.stopPropagation();
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      if (expanded) closeMobileNav(); else openMobileNav();
    }, { passive: true });
  }

  // close mobile nav when clicking outside
  document.addEventListener('click', (ev) => {
    if (!navLinks || !navToggle) return;
    if (navLinks.style.display === 'flex' && !navLinks.contains(ev.target) && !navToggle.contains(ev.target)) {
      closeMobileNav();
    }
  }, { passive: true });

  /* keyboard handling: Esc closes search or mobile nav */
  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape') {
      closeSearchBar();
      closeMobileNav();
    }
  });

  /* optional: close open menus when orientation changes (mobile) */
  window.addEventListener('orientationchange', () => {
    closeSearchBar();
    closeMobileNav();
    setTimeout(setHeaderHeight, 120);
  });

// ...existing code...
document.addEventListener('DOMContentLoaded', () => {
  const mobileMenu = document.getElementById('mobileMenu');
  const navLinks = document.getElementById('navLinks') || document.querySelector('.nav-links');
  const closeMenu = document.getElementById('closeMenu');

  if (!mobileMenu || !navLinks) {
    console.warn('mobileMenu or navLinks not found', { mobileMenu, navLinks });
    return;
  }

  function setNav(open) {
    const isOpen = typeof open === 'boolean' ? open : !navLinks.classList.contains('open');
    navLinks.classList.toggle('open', isOpen);
    document.body.classList.toggle('nav-open', isOpen);
    mobileMenu.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    navLinks.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
    console.log('nav open:', isOpen);
    // swap icon if FontAwesome classes are used
    if (isOpen) { mobileMenu.classList.remove('fa-bars'); mobileMenu.classList.add('fa-xmark'); }
    else { mobileMenu.classList.remove('fa-xmark'); mobileMenu.classList.add('fa-bars'); }
  }

  mobileMenu.addEventListener('click', (e) => { e.stopPropagation(); setNav(); });
  if (closeMenu) closeMenu.addEventListener('click', (e) => { e.stopPropagation(); setNav(false); });

  // prevent clicks inside nav from closing it
  navLinks.addEventListener('click', (e) => e.stopPropagation());

  // close on outside click or Esc
  document.addEventListener('click', () => { if (navLinks.classList.contains('open')) setNav(false); }, { passive: true });
  document.addEventListener('keydown', (ev) => { if (ev.key === 'Escape') setNav(false); });
});

});



