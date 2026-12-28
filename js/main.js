/* ============================================
   ALAMEX — Main JavaScript
   ============================================ */

(function () {
  'use strict';

  // --- Mobile Navigation Toggle ---
  const navToggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('nav');

  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      const isOpen = nav.classList.toggle('nav--open');
      navToggle.classList.toggle('nav-toggle--active');
      navToggle.setAttribute('aria-expanded', isOpen);
    });

    // Close nav when clicking a link (mobile)
    nav.querySelectorAll('.nav__link').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('nav--open');
        navToggle.classList.remove('nav-toggle--active');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // --- Header scroll effect ---
  const header = document.getElementById('header');

  if (header) {
    var lastScroll = 0;
    window.addEventListener('scroll', function () {
      var currentScroll = window.pageYOffset;
      if (currentScroll > 10) {
        header.classList.add('header--scrolled');
      } else {
        header.classList.remove('header--scrolled');
      }
      lastScroll = currentScroll;
    }, { passive: true });
  }

  // --- Contact Form Handling ---
  // Formspree redirects back to ?sent=true after submission
  const form = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success');

  if (form && formSuccess) {
    // Check if we're returning from a successful submission
    var urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('sent') === 'true') {
      form.style.display = 'none';
      formSuccess.style.display = 'block';
      // Confirmed Formspree submission: record a GA4 lead once per session.
      if (window.location.pathname.indexOf('/contact') === 0) {
        var leadKey = 'alamex_generate_lead';
        var already = false;
        try { already = sessionStorage.getItem(leadKey) === '1'; } catch (e) {}
        if (!already) {
          try { sessionStorage.setItem(leadKey, '1'); } catch (e) {}
          window.dataLayer = window.dataLayer || [];
          if (typeof window.gtag !== 'function') {
            window.gtag = function () { window.dataLayer.push(arguments); };
          }
          window.gtag('event', 'generate_lead', {
            event_category: 'contact',
            page_path: window.location.pathname
          });
        }
      }
      // Clean up the URL
      if (window.history.replaceState) {
        window.history.replaceState({}, document.title, window.location.pathname);
      }
    }
  }

  // --- Scroll-triggered fade-in animations ---
  var animateElements = document.querySelectorAll('.card, .process__step, .stat__number, .contact-info__item');

  if (animateElements.length > 0 && 'IntersectionObserver' in window) {
    // Add initial hidden state
    animateElements.forEach(function (el) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          // Stagger animations within the same parent
          var parent = entry.target.parentElement;
          var siblings = Array.from(parent.children).filter(function (child) {
            return animateElements.length && Array.from(animateElements).indexOf(child) !== -1;
          });
          var index = siblings.indexOf(entry.target);
          var delay = index * 100;

          setTimeout(function () {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
          }, delay);

          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    animateElements.forEach(function (el) { observer.observe(el); });
  }

  // --- Smooth scroll for anchor links ---
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // --- CTA click tracking (GA4) ---
  // Any link with data-cta fires a select_promotion-style event so we can see
  // lander CTA intent before any payment or calendar integration existed.
  if (typeof gtag === "function") { gtag("config", "AW-806204694"); }

  document.querySelectorAll("a[data-cta]").forEach(function (el) {
    el.addEventListener("click", function () {
      if (typeof gtag !== "function") return;
      gtag("event", "cta_click", {
        cta_id: el.getAttribute("data-cta"),
        cta_position: el.getAttribute("data-cta-position") || "unknown",
        page_path: window.location.pathname
      });
      // Google Ads proxy conversion: a CTA click, not a sale. Paid media only.
      gtag("event", "conversion", {
        send_to: "AW-806204694/KarZCKSnz_ccEJbqtoAD",
        value: 0,
        currency: "GBP"
      });
    });
  });

})();

// --- Pinned "Get in Touch" bar (phones only) ---
// Appears once the top section has scrolled away, hides only while the closing
// call-to-action button is on screen, and is not shown on the contact page itself.
(function () {
  if (location.pathname.indexOf('/contact') === 0) return;
  var top = document.querySelector('.hero, .page-header');
  if (!top || !('IntersectionObserver' in window)) return;
  var bar = document.createElement('div');
  bar.className = 'sticky-cta';
  bar.innerHTML = '<a href="/contact/" class="btn btn--white" data-cta="sticky_contact" data-cta-position="sticky">Get in Touch</a>';
  document.body.appendChild(bar);
  document.body.classList.add('has-sticky-cta');
  var state = { top: true };
  // Hide only while the closing call-to-action button itself is on screen.
  // ...and while any form is on screen, so it never competes with a form being filled in.
  var ends = Array.prototype.slice.call(document.querySelectorAll('.cta-banner .btn, form'));
  var endSeen = ends.map(function () { return false; });
  function update() {
    var atEnd = endSeen.some(function (v) { return v; });
    bar.classList.toggle('sticky-cta--show', !state.top && !atEnd);
  }
  new IntersectionObserver(function (e) { state.top = e[0].isIntersecting; update(); }).observe(top);
  ends.forEach(function (el, i) {
    new IntersectionObserver(function (e) { endSeen[i] = e[0].isIntersecting; update(); }).observe(el);
  });
})();

// --- Floating ChatGPT Button (all pages) ---
// Shows after scrolling past hero, hides when footer/CTAs/forms are visible
(function () {
  'use strict';
  
  // Find hero/page-header to track scroll position
  var top = document.querySelector('.hero, .page-header');
  if (!top || !('IntersectionObserver' in window)) return;
  
  // Create the floating button
  var floatBtn = document.createElement('a');
  floatBtn.href = 'https://chatgpt.com/b/alamex-com';
  floatBtn.target = '_blank';
  floatBtn.rel = 'noopener noreferrer';
  floatBtn.className = 'chatgpt-float';
  floatBtn.setAttribute('aria-label', 'Chat with Alamex on ChatGPT');
  
  // OpenAI logo icon (ChatGPT wordmark/icon in white for dark button)
  floatBtn.innerHTML = 
    '<span class="chatgpt-float__icon">' +
      '<svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">' +
        '<path d="M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494zM3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.759a.771.771 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646zM2.34 7.896a4.485 4.485 0 0 1 2.366-1.973V11.6a.766.766 0 0 0 .388.676l5.815 3.355-2.02 1.168a.076.076 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.872zm16.597 3.855l-5.833-3.387L15.119 7.2a.076.076 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.667zm2.01-3.023l-.141-.085-4.774-2.782a.776.776 0 0 0-.785 0L9.409 9.23V6.897a.066.066 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66zm-12.64 4.135l-2.02-1.164a.08.08 0 0 1-.038-.057V6.075a4.5 4.5 0 0 1 7.375-3.453l-.142.08-4.778 2.758a.795.795 0 0 0-.393.681zm1.097-2.365l2.602-1.5 2.607 1.5v2.999l-2.597 1.5-2.607-1.5z"/>' +
      '</svg>' +
    '</span>' +
    '<span class="chatgpt-float__text">' +
      (window.innerWidth <= 480 ? 'Ask our AI' : 'Ask our AI assistant') +
    '</span>';
  
  document.body.appendChild(floatBtn);
  
  // Visibility control: show from page load, hide near footer/CTAs/forms
  var obstructions = Array.prototype.slice.call(
    document.querySelectorAll('.cta-banner, .footer, form')
  );
  var obstructionSeen = obstructions.map(function () { return false; });
  
  function updateVisibility() {
    var isObstructed = obstructionSeen.some(function (v) { return v; });
    var shouldShow = !isObstructed;
    floatBtn.classList.toggle('chatgpt-float--show', shouldShow);
    
    // Adjust position if sticky CTA bar is visible (mobile only)
    var stickyBar = document.querySelector('.sticky-cta--show');
    floatBtn.classList.toggle('chatgpt-float--above-sticky', !!stickyBar);
  }
  
  // Show button immediately on page load
  updateVisibility();
  
  // Watch footer, CTAs, and forms (hide button when they enter lower portion of viewport)
  obstructions.forEach(function (el, i) {
    new IntersectionObserver(function (e) {
      obstructionSeen[i] = e[0].isIntersecting;
      updateVisibility();
    }, { rootMargin: '0px 0px -150px 0px' }).observe(el);
  });
  
  // Watch for sticky CTA bar visibility changes
  setTimeout(function() {
    var stickyBar = document.querySelector('.sticky-cta');
    if (stickyBar && 'MutationObserver' in window) {
      new MutationObserver(function() {
        updateVisibility();
      }).observe(stickyBar, { attributes: true, attributeFilter: ['class'] });
    }
  }, 200);
  
  // GA4 tracking for floating button
  floatBtn.addEventListener('click', function () {
    if (typeof gtag === 'function') {
      gtag('event', 'chatgpt_agent_click', {
        button_location: 'floating',
        page_path: window.location.pathname
      });
    }
  });
})();
