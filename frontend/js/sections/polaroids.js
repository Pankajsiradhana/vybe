/* ═══════════════════════════════════════════
   VYBE — Polaroids Section JS
   GSAP ScrollTrigger entrance animation
   ═══════════════════════════════════════════ */

/**
 * Initializes the scattered polaroid card entrance animation.
 * Cards fly in from random off-screen positions when the
 * section enters viewport, then settle to their CSS-defined positions.
 */
export function initPolaroids() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

    const cards = document.querySelectorAll('.polaroid-card');
    if (!cards.length) return;

    gsap.from(cards, {
        duration: 0.7,
        opacity: 0,
        x: () => gsap.utils.random(-400, 400),
        y: () => gsap.utils.random(-300, 100),
        rotation: () => gsap.utils.random(-40, 40),
        scale: 0.6,
        stagger: {
            each: 0.07,
            from: 'random'
        },
        ease: 'back.out(1.4)',
        scrollTrigger: {
            trigger: '#polaroids',
            start: 'top 65%',
            once: true
        }
    });
}
