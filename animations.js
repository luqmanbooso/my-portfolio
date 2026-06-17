/**
 * GSAP SCROLL ANIMATIONS
 * Luqman Booso Portfolio — Antigravity Design
 * ScrollTrigger-powered reveal system + all section animations
 */

(function () {
  'use strict';

  // Wait for DOM
  document.addEventListener('DOMContentLoaded', () => {

    // ── Register Plugins ──────────────────────────────────
    gsap.registerPlugin(ScrollTrigger, TextPlugin);

    // ── Smooth Scroll (GSAP doesn't hijack, CSS handles it) ──

    // ════════════════════════════════════════════════════════
    // HERO ENTRANCE ANIMATION
    // ════════════════════════════════════════════════════════
    const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    heroTl
      .to('#hero-badge', {
        opacity: 1,
        y: 0,
        duration: 0.8,
        delay: 0.3,
      })
      .to('.hero-name-line', {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'expo.out',
      }, '-=0.4')
      .to('#hero-title', {
        opacity: 1,
        duration: 0.5,
      }, '-=0.4')
      .to('#hero-desc', {
        opacity: 1,
        y: 0,
        duration: 0.7,
      }, '-=0.3')
      .to('#hero-actions', {
        opacity: 1,
        y: 0,
        duration: 0.7,
      }, '-=0.4')
      .to('#hero-stats', {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: 'back.out(1.7)',
      }, '-=0.3')
      .to('#scroll-cue', {
        opacity: 1,
        duration: 0.6,
      }, '-=0.2');

    // ── Typewriter Effect ────────────────────────────────
    const roles = [
      'Full-Stack Developer',
      'Creative Engineer',
      'UI/UX Craftsman',
      'Open Source Builder',
      'Problem Solver',
    ];

    let roleIndex = 0;
    const typewriterEl = document.getElementById('typewriter-text');

    function typeRole(text, cb) {
      let i = 0;
      typewriterEl.textContent = '';
      const interval = setInterval(() => {
        typewriterEl.textContent += text[i];
        i++;
        if (i >= text.length) {
          clearInterval(interval);
          setTimeout(() => eraseRole(cb), 2200);
        }
      }, 60);
    }

    function eraseRole(cb) {
      const interval = setInterval(() => {
        const current = typewriterEl.textContent;
        if (current.length === 0) {
          clearInterval(interval);
          cb && cb();
          return;
        }
        typewriterEl.textContent = current.slice(0, -1);
      }, 35);
    }

    function cycleRoles() {
      typeRole(roles[roleIndex], () => {
        roleIndex = (roleIndex + 1) % roles.length;
        cycleRoles();
      });
    }

    // Start typewriter after hero reveal
    setTimeout(cycleRoles, 1400);

    // ════════════════════════════════════════════════════════
    // UNIVERSAL REVEAL SYSTEM
    // ════════════════════════════════════════════════════════
    function createReveal(selector, fromProps, extra = {}) {
      const els = gsap.utils.toArray(selector);
      els.forEach((el) => {
        gsap.to(el, {
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            toggleActions: 'play none none none',
          },
          opacity: 1,
          x: 0,
          y: 0,
          duration: extra.duration || 0.9,
          delay: extra.delay || 0,
          ease: extra.ease || 'power3.out',
          ...extra,
        });
      });
    }

    // Section labels
    createReveal('.section-label', {}, { duration: 0.6 });

    // Section headings (stagger if multiple)
    gsap.utils.toArray('.reveal-text').forEach((el, i) => {
      gsap.to(el, {
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          toggleActions: 'play none none none',
        },
        opacity: 1,
        y: 0,
        duration: 0.8,
        delay: i * 0.08,
        ease: 'power3.out',
      });
    });

    // Left reveals
    createReveal('.reveal-left', {}, { x: 0, duration: 0.9, ease: 'expo.out' });

    // Right reveals
    createReveal('.reveal-right', {}, { x: 0, duration: 0.9, ease: 'expo.out' });

    // ════════════════════════════════════════════════════════
    // ABOUT SECTION — floating badge entrance
    // ════════════════════════════════════════════════════════
    ScrollTrigger.create({
      trigger: '#about',
      start: 'top 80%',
      onEnter: () => {
        gsap.from('.avatar-badge', {
          opacity: 0,
          x: -20,
          stagger: 0.15,
          duration: 0.6,
          ease: 'back.out(1.7)',
        });
        gsap.from('.tag', {
          opacity: 0,
          scale: 0.8,
          stagger: 0.07,
          duration: 0.5,
          ease: 'back.out(1.5)',
        });
      },
    });

    // ════════════════════════════════════════════════════════
    // TECH CARDS — staggered drop from sky
    // ════════════════════════════════════════════════════════
    gsap.utils.toArray('.tech-category').forEach((category, catIndex) => {
      const cards = category.querySelectorAll('.tech-card');

      ScrollTrigger.create({
        trigger: category,
        start: 'top 85%',
        onEnter: () => {
          gsap.to(cards, {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.1,
            delay: catIndex * 0.15,
            ease: 'expo.out',
            onComplete: () => {
              // Animate the skill bars
              cards.forEach((card) => card.classList.add('animated'));
            },
          });
        },
      });
    });

    // ════════════════════════════════════════════════════════
    // PROJECTS — scroll-triggered card entrances
    // ════════════════════════════════════════════════════════
    gsap.utils.toArray('.project-card').forEach((card, i) => {
      gsap.to(card, {
        scrollTrigger: {
          trigger: card,
          start: 'top 88%',
          toggleActions: 'play none none none',
        },
        opacity: 1,
        y: 0,
        duration: 0.9,
        delay: i * 0.12,
        ease: 'expo.out',
      });
    });

    // ════════════════════════════════════════════════════════
    // TIMELINE — SVG line draw + item reveals
    // ════════════════════════════════════════════════════════
    ScrollTrigger.create({
      trigger: '.timeline',
      start: 'top 80%',
      onEnter: () => {
        gsap.to('#timeline-line', {
          height: '100%',
          duration: 1.8,
          ease: 'power2.inOut',
        });
      },
    });

    // Timeline items
    const tlItems = gsap.utils.toArray('.timeline-item');
    tlItems.forEach((item, i) => {
      const isRight = item.classList.contains('reveal-right');
      gsap.to(item, {
        scrollTrigger: {
          trigger: item,
          start: 'top 88%',
          toggleActions: 'play none none none',
        },
        opacity: 1,
        x: 0,
        duration: 0.85,
        delay: 0.1 * i,
        ease: 'expo.out',
      });
    });

    // ════════════════════════════════════════════════════════
    // CONTACT — form + info reveal
    // ════════════════════════════════════════════════════════
    gsap.to('#contact-card', {
      scrollTrigger: {
        trigger: '#contact-card',
        start: 'top 88%',
        toggleActions: 'play none none none',
      },
      opacity: 1,
      x: 0,
      duration: 0.9,
      ease: 'expo.out',
    });

    gsap.utils.toArray('.contact-info-item, .social-card').forEach((el, i) => {
      gsap.from(el, {
        scrollTrigger: {
          trigger: el,
          start: 'top 92%',
          toggleActions: 'play none none none',
        },
        opacity: 0,
        y: 20,
        duration: 0.6,
        delay: i * 0.08,
        ease: 'power3.out',
      });
    });

    // ════════════════════════════════════════════════════════
    // NAVBAR — scroll state
    // ════════════════════════════════════════════════════════
    ScrollTrigger.create({
      start: 'top -80',
      end: 'max',
      onUpdate: ({ progress }) => {
        const nav = document.getElementById('nav');
        if (window.scrollY > 80) {
          nav.classList.add('scrolled');
        } else {
          nav.classList.remove('scrolled');
        }
      },
    });

    // ════════════════════════════════════════════════════════
    // PARALLAX on floating elements
    // ════════════════════════════════════════════════════════
    gsap.to('.avatar-container', {
      scrollTrigger: {
        trigger: '.about-section',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1.5,
      },
      y: -40,
      ease: 'none',
    });

    // ════════════════════════════════════════════════════════
    // Magnetic hover on buttons
    // ════════════════════════════════════════════════════════
    document.querySelectorAll('.btn, .nav-cta, .social-card, .project-link').forEach((btn) => {
      btn.addEventListener('mouseenter', () => {
        gsap.to(btn, { scale: 1.04, duration: 0.3, ease: 'power2.out' });
      });
      btn.addEventListener('mouseleave', () => {
        gsap.to(btn, { scale: 1, x: 0, y: 0, duration: 0.4, ease: 'elastic.out(1, 0.4)' });
      });
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const cx = rect.left + rect.width  / 2;
        const cy = rect.top  + rect.height / 2;
        const dx = (e.clientX - cx) * 0.2;
        const dy = (e.clientY - cy) * 0.2;
        gsap.to(btn, { x: dx, y: dy, duration: 0.3, ease: 'power2.out' });
      });
    });

    // ════════════════════════════════════════════════════════
    // Refresh triggers after load
    // ════════════════════════════════════════════════════════
    window.addEventListener('load', () => ScrollTrigger.refresh());

  }); // end DOMContentLoaded

})();
