/* ============================================================
   Bad U's Web Dev – main.js
   Author: Peter Badu
   Version: 1.0

   TABLE OF CONTENTS
   1. Mobile Navigation Toggle
   2. Navbar Scroll Behaviour
   3. Smooth Scroll (fallback for older browsers)
   4. Scroll-triggered Fade Animations
   5. Contact Form Validation & Submission
   6. Active Nav Link Highlight
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ----------------------------------------------------------
     1. MOBILE NAVIGATION TOGGLE
     ---------------------------------------------------------- */
  const navToggle = document.getElementById('navToggle');
  const navLinks  = document.getElementById('navLinks');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.classList.toggle('open', isOpen);
      navToggle.setAttribute('aria-expanded', isOpen);
    });

    // Close nav when a link is clicked (mobile)
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
        navToggle.classList.remove('open');
        navToggle.setAttribute('aria-expanded', false);
      });
    });
  }


  /* ----------------------------------------------------------
     2. NAVBAR SCROLL BEHAVIOUR
     Adds a subtle shadow and tightens padding when scrolled
     ---------------------------------------------------------- */
  const navbar = document.getElementById('navbar');

  if (navbar) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 60) {
        navbar.style.background = 'rgba(10, 10, 10, 0.97)';
      } else {
        navbar.style.background = 'rgba(15, 15, 15, 0.93)';
      }
    }, { passive: true });
  }


  /* ----------------------------------------------------------
     3. SMOOTH SCROLL FALLBACK
     CSS scroll-behavior handles modern browsers.
     This handles anchors for browsers that don't support it.
     ---------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const navHeight = navbar ? navbar.offsetHeight : 0;
        const top = target.getBoundingClientRect().top + window.scrollY - navHeight - 16;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });


  /* ----------------------------------------------------------
     4. SCROLL-TRIGGERED FADE ANIMATIONS
     Elements with class "fade-up" animate in when visible.
     ---------------------------------------------------------- */
  const fadeElements = document.querySelectorAll('.fade-up');

  if ('IntersectionObserver' in window && fadeElements.length) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.animationPlayState = 'running';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    fadeElements.forEach(function (el) {
      el.style.animationPlayState = 'paused';
      observer.observe(el);
    });
  } else {
    // Fallback: just show everything
    fadeElements.forEach(function (el) {
      el.style.opacity = '1';
    });
  }


  /* ----------------------------------------------------------
     5. CONTACT FORM VALIDATION & SUBMISSION
     ---------------------------------------------------------- */
  const form        = document.getElementById('contactForm');
  const nameInput   = document.getElementById('name');
  const contactInput= document.getElementById('contact-input');
  const nameError   = document.getElementById('nameError');
  const contactError= document.getElementById('contactError');
  const formSuccess = document.getElementById('formSuccess');

  if (form) {
    form.addEventListener('submit', function (e) {
      let valid = true;

      // Reset errors
      nameError.textContent    = '';
      contactError.textContent = '';

      // Validate name
      if (!nameInput.value.trim()) {
        nameError.textContent = 'Please enter your name.';
        valid = false;
      }

      // Validate contact (email or phone/WhatsApp)
      if (!contactInput.value.trim()) {
        contactError.textContent = 'Please enter your email or WhatsApp number.';
        valid = false;
      }

      // If invalid, block submission
      if (!valid) {
        e.preventDefault();
        return;
      }

      // Valid — form submits naturally to Formspree (https://formspree.io/f/xzdwljad)
      // Formspree emails Peter and shows a thank-you page automatically.
    });
  }


  /* ----------------------------------------------------------
     6. ACTIVE NAV LINK HIGHLIGHT
     Highlights the nav link matching the visible section
     ---------------------------------------------------------- */
  const sections = document.querySelectorAll('section[id], div[id]');
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

  if (sections.length && navAnchors.length) {
    const sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navAnchors.forEach(function (a) {
            a.style.color = a.getAttribute('href') === '#' + id
              ? 'var(--gold)'
              : '';
          });
        }
      });
    }, { threshold: 0.4 });

    sections.forEach(function (section) {
      sectionObserver.observe(section);
    });
  }

}); // end DOMContentLoaded
