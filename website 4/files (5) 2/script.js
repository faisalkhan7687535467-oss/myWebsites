/* ============================================================
   ELARA DEVELOPMENTS — script.js
   All interactivity: navbar, scroll reveals, drag slider,
   testimonial carousel, FAQ accordion, form feedback
============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ─────────────────────────────────────────────
     1. NAVBAR — handled by components.js
  ───────────────────────────────────────────── */


  /* ─────────────────────────────────────────────
     2. SCROLL REVEAL — IntersectionObserver
  ───────────────────────────────────────────── */
  const revealEls = document.querySelectorAll('.reveal-up, .reveal-scale');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(el => {
    // Skip hero elements — they use CSS animation directly
    if (!el.closest('.hero-content')) {
      revealObserver.observe(el);
    }
  });


  /* ─────────────────────────────────────────────
     3. HERO PARALLAX on mouse move
  ───────────────────────────────────────────── */
  const heroImg = document.getElementById('heroImg');
  if (heroImg) {
    document.querySelector('.hero').addEventListener('mousemove', (e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const xPct = (e.clientX - rect.left) / rect.width  - 0.5;
      const yPct = (e.clientY - rect.top)  / rect.height - 0.5;
      heroImg.style.transform = `scale(1.05) translate(${xPct * 12}px, ${yPct * 8}px)`;
    });
    document.querySelector('.hero').addEventListener('mouseleave', () => {
      heroImg.style.transform = 'scale(1.0)';
    });
  }


  /* ─────────────────────────────────────────────
     4. INTERIOR IMAGE ACCORDION — hover to expand
  ───────────────────────────────────────────── */
  const accPanels = document.querySelectorAll('.acc-panel');

  accPanels.forEach((panel) => {
    panel.addEventListener('mouseenter', () => {
      accPanels.forEach(p => p.classList.remove('active'));
      panel.classList.add('active');
    });
  });

  // On mouse leave the whole accordion, revert to first panel
  const accordion = document.querySelector('.interior-accordion');
  if (accordion) {
    accordion.addEventListener('mouseleave', () => {
      accPanels.forEach(p => p.classList.remove('active'));
      accPanels[0].classList.add('active');
    });
  }


  /* ─────────────────────────────────────────────
     5. TESTIMONIAL CAROUSEL
  ───────────────────────────────────────────── */
  const testimonialCards = document.querySelectorAll('.testimonial-card');
  const testimonialDots  = document.querySelectorAll('.testimonial-dots .dot');
  let currentTestimonial = 0;
  let testimonialTimer   = null;

  function showTestimonial(idx) {
    testimonialCards.forEach(c => c.classList.remove('active'));
    testimonialDots.forEach(d => d.classList.remove('active'));
    testimonialCards[idx].classList.add('active');
    testimonialDots[idx].classList.add('active');
    currentTestimonial = idx;
  }

  function nextTestimonial() {
    const next = (currentTestimonial + 1) % testimonialCards.length;
    showTestimonial(next);
  }

  function startTestimonialAuto() {
    testimonialTimer = setInterval(nextTestimonial, 5000);
  }

  testimonialDots.forEach(dot => {
    dot.addEventListener('click', () => {
      clearInterval(testimonialTimer);
      showTestimonial(parseInt(dot.dataset.idx));
      startTestimonialAuto();
    });
  });

  if (testimonialCards.length > 0) startTestimonialAuto();


  /* ─────────────────────────────────────────────
     6. FAQ ACCORDION
  ───────────────────────────────────────────── */
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');

      // Close all
      document.querySelectorAll('.faq-item.open').forEach(openItem => {
        openItem.classList.remove('open');
      });

      // Open clicked if it was closed
      if (!isOpen) {
        item.classList.add('open');
      }
    });
  });


  /* ─────────────────────────────────────────────
     7. SMOOTH ACTIVE NAV LINK on scroll
  ───────────────────────────────────────────── */
  const sections   = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navAnchors.forEach(a => {
          a.style.color = a.getAttribute('href') === `#${id}`
            ? 'var(--gold)'
            : '';
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => sectionObserver.observe(s));


  /* ─────────────────────────────────────────────
     8. CONTACT FORM — button feedback
  ───────────────────────────────────────────── */
  const sendBtn = document.getElementById('sendBtn');
  if (sendBtn) {
    sendBtn.addEventListener('click', () => {
      const originalText = sendBtn.textContent;
      sendBtn.textContent = 'Sending…';
      sendBtn.disabled = true;
      sendBtn.style.opacity = '0.7';

      setTimeout(() => {
        sendBtn.textContent = '✓ Message Sent!';
        sendBtn.style.opacity = '1';
        sendBtn.style.background = 'var(--green-mid)';
        sendBtn.style.color = 'var(--gold-light)';

        setTimeout(() => {
          sendBtn.textContent = originalText;
          sendBtn.disabled = false;
          sendBtn.style.background = '';
          sendBtn.style.color = '';
        }, 3500);
      }, 1600);
    });
  }


  /* ─────────────────────────────────────────────
     9. IMAGE HOVER TILT EFFECT on property/blog cards
  ───────────────────────────────────────────── */
  document.querySelectorAll('.blog-card, .property-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width  - 0.5) * 6;
      const y = ((e.clientY - rect.top)  / rect.height - 0.5) * 4;
      card.style.transform = `perspective(800px) rotateY(${x}deg) rotateX(${-y}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });


  /* ─────────────────────────────────────────────
     10. NUMBER COUNTER ANIMATION (stats)
  ───────────────────────────────────────────── */
  function animateCounter(el, target, duration = 1800) {
    let start = 0;
    const step = Math.ceil(target / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        el.textContent = target + (el.dataset.suffix || '');
        clearInterval(timer);
      } else {
        el.textContent = start + (el.dataset.suffix || '');
      }
    }, 16);
  }

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        animateCounter(el, parseInt(el.dataset.target));
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-target]').forEach(el => counterObserver.observe(el));


  /* ─────────────────────────────────────────────
     11. NAVBAR hide/show — handled by components.js
  ───────────────────────────────────────────── */

});

(function () {
  var DURATION = 5000; // ms between slides
  var slides   = document.querySelectorAll('.gs-slide');
  var fills    = document.querySelectorAll('.gs-line-fill');
  var prev     = document.getElementById('gsPrev');
  var next     = document.getElementById('gsNext');
  var current  = 0;
  var timer    = null;

  function goTo(idx) {
    /* Remove active from current */
    slides[current].classList.remove('active');

    /* Reset ALL fill bars instantly */
    fills.forEach(function(f) {
      f.style.transition = 'none';
      f.style.width = '0%';
    });

    /* Move to new index */
    current = (idx + slides.length) % slides.length;
    slides[current].classList.add('active');

    /* Animate the fill bar on the new active slide */
    var activeFill = slides[current].querySelector('.gs-line-fill');
    if (activeFill) {
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          activeFill.style.transition = 'width ' + DURATION + 'ms linear';
          activeFill.style.width = '100%';
        });
      });
    }
  }

  function startAuto() {
    clearInterval(timer);
    timer = setInterval(function () { goTo(current + 1); }, DURATION);
  }

  /* Arrow clicks */
  next.addEventListener('click', function () { goTo(current + 1); startAuto(); });
  prev.addEventListener('click', function () { goTo(current - 1); startAuto(); });

  /* Touch / swipe */
  var touchStartX = 0;
  var slider = document.querySelector('.gs-slider');
  slider.addEventListener('touchstart', function (e) {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });
  slider.addEventListener('touchend', function (e) {
    var diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      goTo(diff > 0 ? current + 1 : current - 1);
      startAuto();
    }
  }, { passive: true });

  /* Pause on hover */
  slider.addEventListener('mouseenter', function () { clearInterval(timer); });
  slider.addEventListener('mouseleave', startAuto);

  /* Keyboard arrows */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { goTo(current + 1); startAuto(); }
    if (e.key === 'ArrowLeft')  { goTo(current - 1); startAuto(); }
  });

  /* Boot */
  goTo(0);
  startAuto();
})();