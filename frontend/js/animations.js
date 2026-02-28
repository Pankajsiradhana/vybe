/* ═══════════════════════════════════════════
   VYBE — Animations (JS helper)
   Additional animation utilities
   ═══════════════════════════════════════════ */

/**
 * Wraps requestAnimationFrame-based animations.
 * Utility module for any non-GSAP animations.
 */

/**
 * Creates a simple parallax effect on scroll for a given element.
 * @param {HTMLElement} element - The element to parallax
 * @param {number} speed - Parallax speed factor (0.1 = subtle, 0.5 = strong)
 */
export function parallax(element, speed = 0.2) {
    if (!element) return;

    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        const offset = scrolled * speed;
        element.style.transform = `translateY(${offset}px)`;
    }, { passive: true });
}

/**
 * Adds a counter animation (counts up from 0 to target).
 * @param {HTMLElement} element - Element to display the count
 * @param {number} target - Target number to count to
 * @param {number} duration - Duration in milliseconds
 */
export function animateCounter(element, target, duration = 2000) {
    if (!element) return;

    const start = 0;
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(start + (target - start) * eased);

        element.textContent = current.toLocaleString();

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}
