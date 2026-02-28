/* ═══════════════════════════════════════════
   VYBE — GSAP Initialization
   ScrollTrigger registration and global animations
   ═══════════════════════════════════════════ */

/**
 * Registers GSAP ScrollTrigger and sets up global
 * scroll-reveal animations for all .reveal and
 * .section-headline elements.
 */
export function initGSAP() {
    // Ensure GSAP is available (loaded via CDN)
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
        console.warn('GSAP not loaded. Skipping scroll animations.');
        // Fallback: make all reveal elements visible
        document.querySelectorAll('.reveal, .section-headline').forEach(el => {
            el.style.opacity = '1';
            el.style.transform = 'none';
        });
        return;
    }

    gsap.registerPlugin(ScrollTrigger);

    /**
     * Global scroll reveal for all elements with .reveal class.
     * Slides up from 50px with fade in.
     */
    gsap.utils.toArray('.reveal').forEach((el) => {
        gsap.from(el, {
            opacity: 0,
            y: 50,
            duration: 0.9,
            delay: parseFloat(el.dataset.delay) || 0,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                once: true
            }
        });
    });

    /**
     * Section headlines slide in from the left.
     */
    gsap.utils.toArray('.section-headline').forEach((el) => {
        gsap.from(el, {
            x: -80,
            opacity: 0,
            duration: 1,
            ease: 'power4.out',
            scrollTrigger: {
                trigger: el,
                start: 'top 80%',
                once: true
            }
        });
    });
}
