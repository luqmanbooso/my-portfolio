/**
 * MAIN.JS — UI Interactions
 * Luqman Booso Portfolio — Antigravity Design
 * Custom cursor, mobile nav, form handling, misc UX
 */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {

    // ════════════════════════════════════════════════════════
    // CUSTOM CURSOR
    // ════════════════════════════════════════════════════════
    const cursor   = document.getElementById('cursor');
    const follower = document.getElementById('cursor-follower');

    let cursorX = 0, cursorY = 0;
    let followerX = 0, followerY = 0;

    document.addEventListener('mousemove', (e) => {
      cursorX = e.clientX;
      cursorY = e.clientY;
      cursor.style.left   = cursorX + 'px';
      cursor.style.top    = cursorY + 'px';
    });

    // Smooth follower using RAF
    function animateFollower() {
      followerX += (cursorX - followerX) * 0.12;
      followerY += (cursorY - followerY) * 0.12;
      follower.style.left = followerX - 16 + 'px';
      follower.style.top  = followerY - 16 + 'px';
      requestAnimationFrame(animateFollower);
    }
    animateFollower();

    // Cursor dot offset
    cursor.style.transform = 'translate(-50%, -50%)';

    // Hover states
    const interactiveEls = document.querySelectorAll(
      'a, button, .tech-card, .project-card, .social-card, .avatar-badge, .tag, .tl-tag'
    );

    interactiveEls.forEach((el) => {
      el.addEventListener('mouseenter', () => {
        cursor.classList.add('hovered');
        follower.classList.add('hovered');
      });
      el.addEventListener('mouseleave', () => {
        cursor.classList.remove('hovered');
        follower.classList.remove('hovered');
      });
    });

    // Hide on mobile (no mouse)
    if ('ontouchstart' in window) {
      cursor.style.display   = 'none';
      follower.style.display = 'none';
      document.body.style.cursor = 'auto';
    }

    // ════════════════════════════════════════════════════════
    // MOBILE NAVIGATION
    // ════════════════════════════════════════════════════════
    const navToggle = document.getElementById('nav-toggle');
    const navLinks  = document.querySelector('.nav-links');
    const navCta    = document.querySelector('.nav-cta');

    if (navToggle) {
      navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('open');
        const isOpen = navLinks.classList.contains('open');

        // Animate hamburger to X
        const spans = navToggle.querySelectorAll('span');
        if (isOpen) {
          spans[0].style.transform = 'translateY(7px) rotate(45deg)';
          spans[1].style.opacity   = '0';
          spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
        } else {
          spans[0].style.transform = '';
          spans[1].style.opacity   = '';
          spans[2].style.transform = '';
        }
      });

      // Close on link click
      navLinks.querySelectorAll('.nav-link').forEach((link) => {
        link.addEventListener('click', () => {
          navLinks.classList.remove('open');
          const spans = navToggle.querySelectorAll('span');
          spans[0].style.transform = '';
          spans[1].style.opacity   = '';
          spans[2].style.transform = '';
        });
      });
    }

    // ════════════════════════════════════════════════════════
    // ACTIVE NAV LINK HIGHLIGHT
    // ════════════════════════════════════════════════════════
    const sections  = document.querySelectorAll('section[id]');
    const navLinkEls = document.querySelectorAll('.nav-link');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinkEls.forEach((link) => {
            link.style.color = '';
            link.style.background = '';
            if (link.getAttribute('href') === '#' + entry.target.id) {
              link.style.color = '#8B5CF6';
            }
          });
        }
      });
    }, { threshold: 0.4 });

    sections.forEach((s) => observer.observe(s));

    // ════════════════════════════════════════════════════════
    // AVATAR IMAGE FALLBACK — emoji if image fails
    // ════════════════════════════════════════════════════════
    const avatarImg = document.getElementById('avatar-img');
    if (avatarImg) {
      avatarImg.addEventListener('error', () => {
        // Replace with a styled emoji fallback
        const fallback = document.createElement('div');
        fallback.style.cssText = `
          width: 200px; height: 200px; border-radius: 50%;
          margin: 0 auto 1.5rem; display: flex; align-items: center;
          justify-content: center; font-size: 5rem;
          background: linear-gradient(135deg, #7C3AED22, #06B6D422);
          border: 2px solid rgba(124,58,237,0.4);
          box-shadow: 0 0 40px rgba(124,58,237,0.25);
        `;
        fallback.textContent = '👨‍💻';
        avatarImg.parentNode.replaceChild(fallback, avatarImg);
      });
    }

    // ════════════════════════════════════════════════════════
    // CONTACT FORM
    // ════════════════════════════════════════════════════════
    const form       = document.getElementById('contact-form');
    const submitBtn  = document.getElementById('submit-btn');

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name    = document.getElementById('name').value.trim();
        const email   = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        if (!name || !email || !message) return;

        // Simulate send
        submitBtn.innerHTML = `
          <span>Sending...</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10" stroke-dasharray="60" stroke-dashoffset="60">
              <animate attributeName="stroke-dashoffset" values="60;0" dur="1s" repeatCount="indefinite"/>
            </circle>
          </svg>`;
        submitBtn.disabled = true;
        submitBtn.style.opacity = '0.7';

        setTimeout(() => {
          submitBtn.innerHTML = `
            <span>Message Sent! 🎉</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M20 6L9 17l-5-5"/>
            </svg>`;
          submitBtn.style.background = 'linear-gradient(135deg, #10B981, #06B6D4)';
          submitBtn.style.opacity = '1';
          form.reset();

          setTimeout(() => {
            submitBtn.innerHTML = `<span>Send Message</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z"/>
              </svg>`;
            submitBtn.style.background = '';
            submitBtn.disabled = false;
          }, 3000);
        }, 1500);
      });
    }

    // ════════════════════════════════════════════════════════
    // BACK TO TOP
    // ════════════════════════════════════════════════════════
    const backToTop = document.getElementById('back-to-top');
    if (backToTop) {
      backToTop.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // ════════════════════════════════════════════════════════
    // TECH CARD INTERACTION — 3D tilt on mouse move
    // ════════════════════════════════════════════════════════
    document.querySelectorAll('.tech-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const cx   = rect.left + rect.width  / 2;
        const cy   = rect.top  + rect.height / 2;
        const dx   = (e.clientX - cx) / (rect.width  / 2);
        const dy   = (e.clientY - cy) / (rect.height / 2);
        card.style.transform = `perspective(600px) rotateY(${dx * 10}deg) rotateX(${-dy * 10}deg) translateY(-4px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });

    // ════════════════════════════════════════════════════════
    // PROJECT CARD — subtle 3D tilt
    // ════════════════════════════════════════════════════════
    document.querySelectorAll('.project-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const cx   = rect.left + rect.width  / 2;
        const cy   = rect.top  + rect.height / 2;
        const dx   = (e.clientX - cx) / (rect.width  / 2);
        const dy   = (e.clientY - cy) / (rect.height / 2);
        card.style.transform = `perspective(1200px) rotateY(${dx * 3}deg) rotateX(${-dy * 2}deg) translateY(-4px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
        // GSAP handles final resting after hover
      });
    });

    // ════════════════════════════════════════════════════════
    // SMOOTH ANCHOR SCROLL
    // ════════════════════════════════════════════════════════
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
          e.preventDefault();
          const navHeight = 80;
          const top = target.getBoundingClientRect().top + window.scrollY - navHeight;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      });
    });

    // ════════════════════════════════════════════════════════
    // COPY EMAIL ON CLICK
    // ════════════════════════════════════════════════════════
    const emailLink = document.querySelector('a[href^="mailto:"]');
    if (emailLink) {
      emailLink.addEventListener('click', (e) => {
        const email = emailLink.getAttribute('href').replace('mailto:', '');
        if (navigator.clipboard) {
          navigator.clipboard.writeText(email).then(() => {
            const orig = emailLink.textContent;
            emailLink.textContent = 'Copied! ✓';
            setTimeout(() => emailLink.textContent = orig, 2000);
          });
        }
      });
    }

    // ════════════════════════════════════════════════════════
    // PAGE PROGRESS INDICATOR
    // ════════════════════════════════════════════════════════
    const progressBar = document.createElement('div');
    progressBar.id = 'progress-bar';
    progressBar.style.cssText = `
      position: fixed;
      top: 0; left: 0;
      height: 2px;
      width: 0%;
      background: linear-gradient(90deg, #7C3AED, #06B6D4);
      z-index: 9999;
      transition: width 0.1s;
      will-change: width;
    `;
    document.body.prepend(progressBar);

    window.addEventListener('scroll', () => {
      const total  = document.body.scrollHeight - window.innerHeight;
      const pct    = (window.scrollY / total) * 100;
      progressBar.style.width = pct + '%';
    });

    // ════════════════════════════════════════════════════════
    // TIMELINE DOT GLOW on scroll into view
    // ════════════════════════════════════════════════════════
    const tlDots = document.querySelectorAll('.timeline-dot');
    const dotObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.boxShadow = '0 0 30px rgba(124,58,237,0.8), 0 0 60px rgba(6,182,212,0.4)';
          entry.target.style.transform = 'scale(1.3)';
          entry.target.style.transition = 'all 0.4s ease';
        }
      });
    }, { threshold: 0.8 });

    tlDots.forEach((dot) => dotObserver.observe(dot));

  }); // end DOMContentLoaded

})();
