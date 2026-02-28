/* ═══════════════════════════════════════════
   VYBE — Custom Cursor
   Dot cursor with lerp-following ring
   ═══════════════════════════════════════════ */

/**
 * Creates and initializes the custom cursor system.
 * Dot follows mouse instantly, ring follows with LERP delay.
 * Interactive elements cause cursor to scale up and change color.
 */
export function initCursor() {
    // Skip on touch devices
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) return;

    // Create cursor dot
    const cursor = document.createElement('div');
    cursor.id = 'cursor';
    document.body.appendChild(cursor);

    // Create cursor ring
    const ring = document.createElement('div');
    ring.id = 'cursor-ring';
    document.body.appendChild(ring);

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;

    /**
     * Track mouse position and move the dot cursor instantly.
     */
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursor.style.left = mouseX + 'px';
        cursor.style.top = mouseY + 'px';
    });

    /**
     * Animate ring position using Linear Interpolation (LERP).
     * Factor 0.12 gives a smooth trailing effect.
     */
    function lerpRing() {
        ringX += (mouseX - ringX) * 0.12;
        ringY += (mouseY - ringY) * 0.12;
        ring.style.left = ringX + 'px';
        ring.style.top = ringY + 'px';
        requestAnimationFrame(lerpRing);
    }
    lerpRing();

    /**
     * Add hover effects to interactive elements.
     * Cursor scales up and turns purple, ring disappears.
     */
    const interactables = document.querySelectorAll(
        'button, a, .poll-option, .polaroid-card, .style-card, .wardrobe-item, .wardrobe__add, .toggle-btn, input, textarea'
    );

    interactables.forEach((el) => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'translate(-50%,-50%) scale(2.5)';
            cursor.style.background = 'var(--purple)';
            cursor.style.mixBlendMode = 'normal';
            ring.style.opacity = '0';
        });

        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'translate(-50%,-50%) scale(1)';
            cursor.style.background = 'var(--black)';
            cursor.style.mixBlendMode = 'difference';
            ring.style.opacity = '0.4';
        });
    });

    // Hide default cursor globally
    document.body.style.cursor = 'none';

    // Also hide cursor on all elements
    const style = document.createElement('style');
    style.textContent = '* { cursor: none !important; }';
    document.head.appendChild(style);
}
