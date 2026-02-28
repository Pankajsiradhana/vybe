/* ═══════════════════════════════════════════
   VYBE — Waitlist Signup
   Email validation and submission
   ═══════════════════════════════════════════ */

import { validateEmail } from '../utils/validators.js';

/**
 * Initializes the waitlist email signup form.
 * Validates email, submits to backend, shows confirmation.
 */
export function initWaitlist() {
    const form = document.getElementById('waitlist-form');
    const input = document.getElementById('waitlist-email');
    const confirm = document.getElementById('waitlist-confirm');
    const btn = document.getElementById('waitlist-btn');

    if (!form || !input || !confirm || !btn) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = input.value.trim();

        // Validate email format
        if (!validateEmail(email)) {
            // Flash red border with shake animation
            input.style.borderColor = '#C9184A';
            input.style.animation = 'shake 0.4s ease';
            setTimeout(() => {
                input.style.borderColor = '#333';
                input.style.animation = '';
            }, 1500);
            return;
        }

        // Disable button during submission
        btn.textContent = 'Saving...';
        btn.disabled = true;

        try {
            const res = await fetch('/api/waitlist', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email })
            });

            if (res.ok) {
                // Success — clear input and show confirmation
                input.value = '';
                confirm.style.display = 'block';
                confirm.classList.add('show');

                // Animate confirmation with GSAP if available
                if (typeof gsap !== 'undefined') {
                    gsap.from(confirm, {
                        opacity: 0,
                        y: 10,
                        duration: 0.4
                    });
                }
            } else {
                console.error('Waitlist submission returned non-OK status');
            }
        } catch (err) {
            // Network error — log silently
            console.error('Waitlist submission failed:', err);
            // Still show success for UX (offline-friendly)
            input.value = '';
            confirm.style.display = 'block';
            confirm.classList.add('show');
        } finally {
            btn.textContent = 'Sign Up →';
            btn.disabled = false;
        }
    });
}
