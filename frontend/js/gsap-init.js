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
     * Global scroll reveal - DISABLED for Style Cards section
     */
    gsap.utils.toArray('.reveal:not(#style-cards .reveal)').forEach((el) => {
        gsap.from(el, {
            opacity: 0,
            y: 30,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: el,
                start: 'top 90%',
                once: true
            }
        });
    });

    // Directly show style cards reveal elements
    document.querySelectorAll('#style-cards .reveal').forEach(el => {
        el.style.opacity = '1';
        el.style.transform = 'none';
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
