/* ═══════════════════════════════════════════
   VYBE — Main Entry Point
   Initializes all modules on DOMContentLoaded
   ═══════════════════════════════════════════ */

import { initCursor } from './cursor.js';
import { initGSAP } from './gsap-init.js';
import { initHero } from './sections/hero.js';
import { initPolaroids } from './sections/polaroids.js';
import { initMarquee } from './sections/marquee.js';
import { initOutfits } from './sections/outfits.js';
import { initPoll } from './interactions/poll.js';
import { initWaitlist } from './interactions/waitlist.js';
import { initFeedback } from './interactions/feedback.js';
import { initHeroToggle } from './sections/hero-toggle.js';
import { initTryOn } from './interactions/tryon.js';

/**
 * Initialize all VYBE modules when the DOM is fully loaded.
 * Order matters: cursor and GSAP must init before section-specific modules.
 */
document.addEventListener('DOMContentLoaded', () => {
  // initCursor();
  initGSAP();
  initHero();
  initPolaroids();
  initMarquee();
  initOutfits();
  initPoll();
  initWaitlist();
  initFeedback();
  initHeroToggle();
  initTryOn();
  initNavScroll();
  initMobileMenu();
  initSmoothScroll();
});

/**
 * Adds shadow to navigation on scroll past threshold.
 * Triggers at 100px scroll depth.
 */
function initNavScroll() {
  const nav = document.getElementById('nav');
  if (!nav) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }, { passive: true });
}

/**
 * Initializes mobile hamburger menu toggle.
 * Opens/closes the fullscreen dark overlay menu.
 */
function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const overlay = document.getElementById('nav-overlay');
  if (!hamburger || !overlay) return;

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    overlay.classList.toggle('open');
    document.body.style.overflow = overlay.classList.contains('open') ? 'hidden' : '';
  });

  // Close menu when a link is clicked
  overlay.querySelectorAll('.nav__overlay-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      overlay.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

/**
 * Enables smooth scrolling for all anchor links.
 * Includes the nav CTA button which scrolls to #poll.
 */
function initSmoothScroll() {
  // All nav links
  document.querySelectorAll('a[href^="#"], .nav__overlay-link[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      const target = document.querySelector(targetId);
      if (target) {
        const offset = 65; // nav height
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // Nav CTA → scroll to poll section
  const navCTA = document.getElementById('nav-cta');
  if (navCTA) {
    navCTA.addEventListener('click', () => {
      const poll = document.getElementById('poll');
      if (poll) {
        const offset = 65;
        const top = poll.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  }
}
