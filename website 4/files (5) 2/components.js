/* ============================================================
   ELARA DEVELOPMENTS — components.js
   Single source of truth for navbar + footer on ALL pages.
   Navbar is pixel-identical to index.html's navbar.
   - Homepage: transparent → white+green on scroll
   - Inner pages: always white+green (no hero)
============================================================ */

/* ── Exact copy of index.html navbar ── */
const NAVBAR_HTML = `
<nav class="navbar" id="navbar">
  <div class="nav-inner">

    <!-- LEFT: Nav Links -->
    <ul class="nav-links" id="navLinks">
      <li><a href="about.html">ABOUT</a></li>
      <li><a href="properties.html">PROPERTIES</a></li>
      <li class="dropdown">
        <a href="profile.html">MEDIA CENTER <span>&#9662;</span></a>
        <ul class="dropdown-menu">
          <li><a href="profile.html">Profile</a></li>
          <li><a href="pricelist.html">Price List</a></li>
          <li><a href="brochure.html">Brochure</a></li>
        </ul>
      </li>
      <li><a href="careers.html">CAREERS</a></li>
    </ul>

    <!-- CENTER: Logo (always links back to home) -->
    <a href="index.html" class="nav-logo nav-logo-center">
    <img src="./assets/logo.png" alt="" style="height:90px;">

      <span class="logo-text">BEACAN<span class="logo-sub">ASSOSIATES</span></span>
    
    </a>

    <!-- RIGHT: CTA Buttons -->
    <div class="nav-cta">
      <a href="index.html#contact" class="btn-outline">Book a Call</a>
      <a href="index.html#contact" class="btn-solid">Contact Now</a>
    </div>

    <!-- Mobile hamburger -->
    <div class="hamburger" id="hamburger">
      <span></span><span></span><span></span>
    </div>

  </div>
</nav>`;

/* ── Footer HTML ── */
const FOOTER_HTML = `
<footer class="footer">
  <div class="footer-main">
    <div class="footer-top-row">
      <div class="footer-brand">
        <a href="index.html" class="footer-logo-link">
          <span class="footer-logo-text">BEACON</span>
          <span class="footer-logo-sub">ASSOSIATES</span>
        </a>
      </div>
      <div class="footer-addr-block">
        <h4 class="footer-addr-title">HEADQUARTER</h4>
        <p>Main Boulevard Plot #1</p>
        <p>Block B Faisal Hills, Islamabad</p>
      </div>
      <div class="footer-addr-block">
        <h4 class="footer-addr-title">PROPERTY LOCATION</h4>
        <p>Main Boulevard Plot #11</p>
        <p>Block A Faisal Hills, Islamabad</p>
      </div>
    </div>
    <div class="footer-mid-row">
      <div class="footer-phones">
        <p>+92 337 1114448</p>
        <p>+92 333 0777775</p>
      </div>
      <div class="footer-presskit">
        <a href="#" class="presskit-btn">Press Kit &#8595;</a>
      </div>
    </div>
    <div class="footer-divider"></div>
    <nav class="footer-nav-row">
      <a href="index.html">Home</a>
      <a href="about.html">About</a>
      <a href="properties.html">Properties</a>
      <a href="profile.html">Profile</a>
      <a href="pricelist.html">Price List</a>
      <a href="brochure.html">Brochure</a>
      <a href="careers.html">Career</a>
      <a href="index.html#contact">Contact</a>
    </nav>
    <div class="footer-divider"></div>
    <div class="footer-bottom-row">
      <p class="footer-copy">&#169; 2026 Beacon Assosiates Ltd.</p>
      <div class="footer-socials">
        <a href="#" aria-label="Facebook" class="social-icon"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg></a>
        <a href="#" aria-label="Instagram" class="social-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg></a>
        <a href="#" aria-label="TikTok" class="social-icon"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.32 6.32 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06z"/></svg></a>
        <a href="#" aria-label="LinkedIn" class="social-icon"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg></a>
        <a href="#" aria-label="YouTube" class="social-icon"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.95C5.12 20 12 20 12 20s6.88 0 8.59-.47a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z"/></svg></a>
        <a href="#" aria-label="X" class="social-icon"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg></a>
        <a href="#" aria-label="Pinterest" class="social-icon"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.236 2.636 7.855 6.356 9.312-.088-.791-.167-2.005.035-2.868.181-.78 1.172-4.97 1.172-4.97s-.299-.598-.299-1.482c0-1.388.806-2.428 1.808-2.428.853 0 1.267.64 1.267 1.408 0 .858-.546 2.14-.828 3.33-.236.995.499 1.806 1.476 1.806 1.771 0 3.133-1.867 3.133-4.562 0-2.386-1.716-4.054-4.165-4.054-2.837 0-4.5 2.126-4.5 4.326 0 .856.33 1.774.741 2.276a.3.3 0 0 1 .069.283c-.076.308-.244.995-.277 1.134-.044.183-.145.222-.334.134-1.249-.581-2.03-2.407-2.03-3.874 0-3.154 2.292-6.052 6.608-6.052 3.469 0 6.165 2.473 6.165 5.776 0 3.447-2.173 6.22-5.19 6.22-1.013 0-1.966-.527-2.292-1.148l-.623 2.378c-.226.869-.835 1.958-1.244 2.621.937.29 1.931.446 2.962.446 5.523 0 10-4.477 10-10S17.523 2 12 2z"/></svg></a>
        <a href="#" aria-label="Snapchat" class="social-icon"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.206 2c1.95 0 5.077 1.036 5.077 4.782v.365c0 .26.018.524.046.794.148.057.315.09.497.09.34 0 .67-.1.96-.29.132-.087.277-.13.422-.13.29 0 .574.163.574.44 0 .394-.45.77-1.3 1.096-.1.038-.214.073-.33.108.062.202.095.413.095.63 0 1.25-1.003 2.364-2.87 3.134-.1.041-.155.15-.124.254.326 1.09 1.422 1.834 2.682 1.834.12 0 .237-.007.35-.022.126-.016.254-.023.38-.023.8 0 1.534.354 1.534.82 0 .372-.382.67-.972.84-.245.07-.51.123-.79.16-.387.05-.567.2-.667.567-.09.33-.3.516-.568.516-.116 0-.238-.03-.367-.09a3.97 3.97 0 0 0-1.618-.36c-.4 0-.784.07-1.14.207-1.024.392-1.71.544-2.367.544-.657 0-1.343-.152-2.367-.544a3.97 3.97 0 0 0-1.14-.207c-.59 0-1.14.13-1.618.36-.13.06-.25.09-.367.09-.268 0-.478-.186-.568-.516-.1-.367-.28-.517-.667-.567-.28-.037-.545-.09-.79-.16-.59-.17-.972-.468-.972-.84 0-.466.734-.82 1.534-.82.126 0 .254.007.38.023.113.015.23.022.35.022 1.26 0 2.356-.744 2.682-1.834.031-.104-.024-.213-.124-.254-1.867-.77-2.87-1.884-2.87-3.134 0-.217.033-.428.095-.63-.116-.035-.23-.07-.33-.108-.85-.326-1.3-.702-1.3-1.096 0-.277.284-.44.574-.44.145 0 .29.043.422.13.29.19.62.29.96.29.182 0 .35-.033.497-.09.028-.27.046-.534.046-.794V6.782C7.13 3.036 10.256 2 12.206 2z"/></svg></a>
      </div>
    </div>
  </div>
</footer>
<a href="https://wa.me/923330777775" class="whatsapp-float" target="_blank" aria-label="Chat on WhatsApp">
  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.978-1.413A9.953 9.953 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18c-1.665 0-3.22-.45-4.553-1.23l-.326-.194-3.373.957.974-3.267-.21-.338A7.962 7.962 0 014 12c0-4.418 3.582-8 8-8s8 3.582 8 8-3.582 8-8 8z"/></svg>
</a>`;

/* ============================================================
   BOOT — runs on every page
============================================================ */
document.addEventListener('DOMContentLoaded', () => {

  /* ── 1. Replace placeholders with real navbar + footer ── */
  const navPH  = document.getElementById('navbar-placeholder');
  const footPH = document.getElementById('footer-placeholder');
  if (navPH)  navPH.outerHTML  = NAVBAR_HTML;
  if (footPH) footPH.outerHTML = FOOTER_HTML;

  /* ── 2. ALL pages behave like homepage ── */
  // Navbar is transparent at top, white+green when scrolled — on every page

  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  if (!navbar) return;

  /* ── 3. Check scroll position immediately on load ── */
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  /* ── 4. Scroll handler ── */
  let lastY = 0;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;

    /* All pages: transparent at top, white+green on scroll */
    if (y > 60) navbar.classList.add('scrolled');
    else        navbar.classList.remove('scrolled');

    /* Hide navbar scrolling down, show scrolling up */
    if (y > lastY && y > 200 && !navLinks.classList.contains('open')) {
      navbar.style.transform = 'translateY(-100%)';
    } else {
      navbar.style.transform = 'translateY(0)';
    }
    lastY = y <= 0 ? 0 : y;
  }, { passive: true });

  navbar.style.transition =
    'transform 0.4s ease, background 0.4s ease, padding 0.4s ease, box-shadow 0.4s ease';

  /* ── 5. Mobile hamburger toggle ── */
  if (hamburger) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navLinks.classList.toggle('open');
      const cta = document.querySelector('.nav-cta');
      if (cta) cta.classList.toggle('open');
    });
  }

  /* Close menu on link click */
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.addEventListener('click', () => {
      if (hamburger) hamburger.classList.remove('open');
      navLinks.classList.remove('open');
      const cta = document.querySelector('.nav-cta');
      if (cta) cta.classList.remove('open');
    });
  });

  /* ── 6. Highlight current page in nav ── */
  const currentFile = p.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const linkFile = (a.getAttribute('href') || '').split('/').pop();
    if (linkFile && linkFile === currentFile) {
      a.style.color = 'var(--gold)';
    }
  });

  /* ── 7. Scroll reveal (IntersectionObserver) ── */
  const revObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        revObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal-up, .reveal-scale').forEach(el => {
    if (!el.closest('.hero-content') && !el.closest('.page-hero-content'))
      revObs.observe(el);
  });

  /* ── 8. Animated counters ── */
  const cntObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const max = parseInt(el.dataset.target);
      const suf = el.dataset.suffix || '';
      let n = 0;
      const step = Math.ceil(max / (1800 / 16));
      const t = setInterval(() => {
        n += step;
        if (n >= max) { el.textContent = max + suf; clearInterval(t); }
        else          { el.textContent = n + suf; }
      }, 16);
      cntObs.unobserve(el);
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('[data-target]').forEach(el => cntObs.observe(el));

  /* ── 9. Interior accordion (hover to expand) ── */
  const panels = document.querySelectorAll('.acc-panel');
  if (panels.length) {
    panels.forEach(p => {
      p.addEventListener('mouseenter', () => {
        panels.forEach(x => x.classList.remove('active'));
        p.classList.add('active');
      });
    });
    const acc = document.querySelector('.interior-accordion');
    if (acc) {
      acc.addEventListener('mouseleave', () => {
        panels.forEach(x => x.classList.remove('active'));
        panels[0].classList.add('active');
      });
    }
  }

  /* ── 10. Testimonial auto-carousel ── */
  const tCards = document.querySelectorAll('.testimonial-card');
  const tDots  = document.querySelectorAll('.testimonial-dots .dot');
  if (tCards.length) {
    let cur = 0;
    const show = i => {
      tCards.forEach(c => c.classList.remove('active'));
      tDots.forEach(d => d.classList.remove('active'));
      tCards[i].classList.add('active');
      if (tDots[i]) tDots[i].classList.add('active');
      cur = i;
    };
    let auto = setInterval(() => show((cur + 1) % tCards.length), 5000);
    tDots.forEach(d => {
      d.addEventListener('click', () => {
        clearInterval(auto);
        show(parseInt(d.dataset.idx));
        auto = setInterval(() => show((cur + 1) % tCards.length), 5000);
      });
    });
  }

  /* ── 11. FAQ accordion ── */
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const was  = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
      if (!was) item.classList.add('open');
    });
  });

  /* ── 12. Form submit feedback ── */
  ['sendBtn', 'applyBtn'].forEach(id => {
    const b = document.getElementById(id);
    if (!b) return;
    b.addEventListener('click', () => {
      const orig = b.textContent;
      b.textContent = 'Sending…'; b.disabled = true;
      setTimeout(() => {
        b.textContent = '✓ Sent!';
        b.style.background = 'var(--green-mid)';
        b.style.color = 'var(--gold-light)';
        setTimeout(() => {
          b.textContent = orig; b.disabled = false;
          b.style.background = ''; b.style.color = '';
        }, 3000);
      }, 1500);
    });
  });

  /* ── 13. Hero parallax on mouse move ── */
  const heroImg = document.getElementById('heroImg');
  if (heroImg) {
    const hero = document.querySelector('.hero');
    if (hero) {
      hero.addEventListener('mousemove', e => {
        const r = hero.getBoundingClientRect();
        heroImg.style.transform =
          `scale(1.05) translate(${((e.clientX - r.left) / r.width  - 0.5) * 12}px,` +
                                 `${((e.clientY - r.top)  / r.height - 0.5) *  8}px)`;
      });
      hero.addEventListener('mouseleave', () => {
        heroImg.style.transform = 'scale(1.0)';
      });
    }
  }

  /* ── 14. Floor plan tabs (brochure page) ── */
  document.querySelectorAll('.fp-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.fp-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.fp-panel').forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      const panel = document.getElementById('plan-' + tab.dataset.plan);
      if (panel) panel.classList.add('active');
    });
  });

});
