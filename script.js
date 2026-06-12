/**
 * محمد حسين النجار — Portfolio Script
 * Premium Arabic RTL Medical Portfolio
 */

(function () {
  'use strict';

  /* ══════════════════════════════════
     LOADER
  ══════════════════════════════════ */
  const loader    = document.getElementById('loader');
  const loaderBar = document.getElementById('loaderBar');

  let progress = 0;
  const loadInterval = setInterval(() => {
    progress += Math.random() * 18;
    if (progress >= 100) { progress = 100; clearInterval(loadInterval); }
    if (loaderBar) loaderBar.style.width = progress + '%';
  }, 90);

  window.addEventListener('load', () => {
    progress = 100;
    if (loaderBar) loaderBar.style.width = '100%';
    setTimeout(() => {
      if (loader) loader.classList.add('hidden');
    }, 500);
  });

  /* ══════════════════════════════════
     THEME
  ══════════════════════════════════ */
  const THEME_KEY  = 'mhn-theme';
  const themeBtn   = document.getElementById('themeToggle');
  const themeIcon  = document.getElementById('themeIcon');

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
    if (themeIcon) {
      themeIcon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }
  }

  applyTheme(localStorage.getItem(THEME_KEY) || 'light');

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });
  }

  /* ══════════════════════════════════
     NAVBAR
  ══════════════════════════════════ */
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  /* Active nav link on scroll */
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    const pos = window.scrollY + 100;
    sections.forEach((sec) => {
      const top    = sec.offsetTop;
      const height = sec.offsetHeight;
      const id     = sec.id;
      if (pos >= top && pos < top + height) {
        navLinks.forEach((l) => {
          l.classList.toggle('active', l.getAttribute('href') === '#' + id);
        });
      }
    });
  }, { passive: true });

  /* Smooth scroll for nav links */
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ══════════════════════════════════
     MOBILE MENU
  ══════════════════════════════════ */
  const burger     = document.getElementById('burger');
  const mobileMenu = document.getElementById('mobileMenu');

  window.closeMobile = function () {
    if (mobileMenu) mobileMenu.classList.remove('open');
    if (burger)     burger.classList.remove('open');
  };

  if (burger && mobileMenu) {
    burger.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      burger.classList.toggle('open', isOpen);
    });
  }

  /* ══════════════════════════════════
     SCROLL REVEAL
  ══════════════════════════════════ */
  const revealEls = document.querySelectorAll('.reveal-up, .reveal-left');

  function applyDelays() {
    revealEls.forEach((el) => {
      const delay = el.getAttribute('data-delay');
      if (delay) el.style.transitionDelay = delay + 'ms';
    });
  }

  function reveal() {
    const vp = window.innerHeight;
    revealEls.forEach((el) => {
      if (el.getBoundingClientRect().top < vp - 60) {
        el.classList.add('revealed');
      }
    });
  }

  applyDelays();
  window.addEventListener('scroll', reveal, { passive: true });
  reveal();

  /* ══════════════════════════════════
     COUNT-UP ANIMATION
  ══════════════════════════════════ */
  let counted = false;

  function countUp() {
    if (counted) return;
    const heroStats = document.querySelector('.hero-stats');
    if (!heroStats) return;
    if (heroStats.getBoundingClientRect().top > window.innerHeight) return;

    counted = true;
    document.querySelectorAll('[data-count]').forEach((el) => {
      const target   = parseInt(el.dataset.count, 10);
      const duration = 1800;
      const start    = performance.now();

      function step(now) {
        const p        = Math.min((now - start) / duration, 1);
        const eased    = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.floor(eased * target);
        if (p < 1) requestAnimationFrame(step);
        else       el.textContent = target;
      }
      requestAnimationFrame(step);
    });
  }

  window.addEventListener('scroll', countUp, { passive: true });
  countUp();

  /* ══════════════════════════════════
     SKILL BARS
  ══════════════════════════════════ */
  let skillsAnimated = false;

  function animateSkills() {
    if (skillsAnimated) return;
    const cvSection = document.getElementById('cv');
    if (!cvSection) return;
    if (cvSection.getBoundingClientRect().top > window.innerHeight) return;

    skillsAnimated = true;
    document.querySelectorAll('.skill-fill[data-w]').forEach((el) => {
      setTimeout(() => { el.style.width = el.dataset.w + '%'; }, 200);
    });
  }

  window.addEventListener('scroll', animateSkills, { passive: true });
  animateSkills();

  /* ══════════════════════════════════
     BOOKING MODAL
  ══════════════════════════════════ */
  const bookingModal  = document.getElementById('bookingModal');
  const modalForm     = document.getElementById('modalForm');
  const modalSuccess  = document.getElementById('modalSuccess');
  const bookService   = document.getElementById('bookService');
  const bookedDisplay = document.getElementById('bookedServiceDisplay');

  window.openBooking = function (serviceName) {
    if (!bookingModal) return;

    /* Reset to form view */
    if (modalForm)    modalForm.style.display    = '';
    if (modalSuccess) modalSuccess.classList.add('hidden');
    clearErrors();

    /* Pre-fill service */
    if (bookService && serviceName) {
      bookService.value = serviceName;
    }

    bookingModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  window.closeBooking = function () {
    if (bookingModal) bookingModal.classList.remove('open');
    document.body.style.overflow = '';
  };

  /* Close on backdrop click */
  if (bookingModal) {
    bookingModal.addEventListener('click', (e) => {
      if (e.target === bookingModal) window.closeBooking();
    });
  }

  /* Escape key */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') window.closeBooking();
  });

  /* Validation helpers */
  function clearErrors() {
    document.querySelectorAll('.field-error').forEach((e) => e.classList.remove('visible'));
    document.querySelectorAll('.form-field input, .form-field select').forEach((f) => f.classList.remove('error'));
  }

  function showError(fieldId, errId) {
    const field = document.getElementById(fieldId);
    const err   = document.getElementById(errId);
    if (field) field.classList.add('error');
    if (err)   err.classList.add('visible');
  }

  /* Submit */
  window.submitBooking = function () {
    clearErrors();
    const name    = document.getElementById('bookName');
    const phone   = document.getElementById('bookPhone');
    const service = document.getElementById('bookService');

    let valid = true;

    if (!name || !name.value.trim()) {
      showError('bookName', 'nameErr'); valid = false;
    }
    if (!phone || !phone.value.trim() || phone.value.trim().length < 8) {
      showError('bookPhone', 'phoneErr'); valid = false;
    }
    if (!service || !service.value) {
      showError('bookService', 'serviceErr'); valid = false;
    }

    if (!valid) return;

    /* Build WhatsApp message */
    const note    = document.getElementById('bookNote');
    const noteVal = note && note.value.trim() ? note.value.trim() : 'لا يوجد';

    const msg = [
      'طلب حجز جديد',
      '─────────────────',
      'الاسم: ' + name.value.trim(),
      'الهاتف: ' + phone.value.trim(),
      'الخدمة: ' + service.value,
      'ملاحظات: ' + noteVal,
      '─────────────────',
      'تم الإرسال من الموقع الرسمي'
    ].join('\n');

    const waURL = 'https://wa.me/201274789911?text=' + encodeURIComponent(msg);
    window.open(waURL, '_blank');

    /* Show success */
    if (modalForm)    modalForm.style.display = 'none';
    if (modalSuccess) modalSuccess.classList.remove('hidden');
    if (bookedDisplay && service) {
      bookedDisplay.textContent = service.value;
    }

    /* Clear form */
    if (name)    name.value    = '';
    if (phone)   phone.value   = '';
    if (service) service.value = '';
    if (note)    note.value    = '';
  };

  /* Modal close buttons wired from HTML via onclick — also handle modalClose */
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  if (modalCloseBtn) modalCloseBtn.addEventListener('click', window.closeBooking);

})();
