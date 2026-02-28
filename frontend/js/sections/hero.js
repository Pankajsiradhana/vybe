/* ═══════════════════════════════════════════
   VYBE — Hero Section JS
   Hero headline animation + video modal
   ═══════════════════════════════════════════ */

/**
 * Initializes hero section:
 * - GSAP staggered headline entrance animation
 * - Video modal open/close handlers
 */
export function initHero() {
    animateHeroHeadline();
    initVideoModal();
}

/**
 * Animates the hero headline words with staggered slide-up.
 * Each word slides up from translateY(100%) with 120ms delay.
 */
function animateHeroHeadline() {
    if (typeof gsap === 'undefined') return;

    const words = document.querySelectorAll('.hero__headline-word span');
    if (!words.length) return;

    gsap.from(words, {
        y: '100%',
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power4.out',
        delay: 0.3
    });

    // Animate floating text block
    const floatingText = document.querySelector('.hero__floating-text');
    if (floatingText) {
        gsap.from(floatingText, {
            opacity: 0,
            x: 40,
            duration: 0.8,
            delay: 0.8,
            ease: 'power3.out'
        });
    }

    // Animate bottom text
    const bottomText = document.querySelector('.hero__bottom-text');
    if (bottomText) {
        gsap.from(bottomText, {
            opacity: 0,
            y: 30,
            duration: 0.8,
            delay: 1,
            ease: 'power3.out'
        });
    }

    // Animate floating cards
    const cards = document.querySelectorAll('.hero__card');
    if (cards.length) {
        gsap.from(cards, {
            opacity: 0,
            x: 60,
            duration: 0.7,
            stagger: 0.15,
            delay: 1.2,
            ease: 'power3.out'
        });
    }
}

/**
 * Sets up video modal open/close functionality.
 * Play button opens modal, close button and backdrop close it.
 */
function initVideoModal() {
    const playBtn = document.getElementById('play-btn');
    const modal = document.getElementById('video-modal');
    const closeBtn = document.getElementById('video-modal-close');

    if (!playBtn || !modal || !closeBtn) return;

    playBtn.addEventListener('click', () => {
        modal.classList.add('open');
        document.body.style.overflow = 'hidden';
    });

    closeBtn.addEventListener('click', () => {
        modal.classList.remove('open');
        document.body.style.overflow = '';
    });

    // Close on backdrop click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('open');
            document.body.style.overflow = '';
        }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('open')) {
            modal.classList.remove('open');
            document.body.style.overflow = '';
        }
    });
}
