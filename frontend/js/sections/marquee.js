/* ═══════════════════════════════════════════
   VYBE — Marquee Section JS
   Any JS-based marquee enhancements
   ═══════════════════════════════════════════ */

/**
 * Initializes marquee behavior.
 * The marquee animation is primarily CSS-driven.
 * This module handles any dynamic adjustments.
 */
export function initMarquee() {
    // Marquee animation is handled purely by CSS keyframes.
    // This module reserved for any future dynamic behavior
    // (e.g., dynamic content injection, speed adjustments).

    const marquees = document.querySelectorAll('.marquee');
    marquees.forEach(marquee => {
        // Ensure smooth infinite loop by cloning track content if needed
        const track = marquee.querySelector('.marquee__track');
        if (!track) return;

        // Track already has duplicated content in HTML
        // No additional JS needed for the current implementation
    });
}
