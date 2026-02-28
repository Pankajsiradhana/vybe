/* ═══════════════════════════════════════════
   VYBE — Outfits / Style Cards Section JS
   Hover effects and card interactions
   ═══════════════════════════════════════════ */

/**
 * Initializes style card section interactions.
 * Adds hover z-index management and touch support.
 */
export function initOutfits() {
    const cards = document.querySelectorAll('.style-card');

    cards.forEach(card => {
        /**
         * Bring card to front on hover by setting a high z-index.
         * Reset when mouse leaves.
         */
        card.addEventListener('mouseenter', () => {
            card.style.zIndex = '10';
        });

        card.addEventListener('mouseleave', () => {
            // Restore original z-index (card 3 has z-index 2)
            card.style.zIndex = card.classList.contains('style-card--3') ? '2' : '';
        });
    });
}
