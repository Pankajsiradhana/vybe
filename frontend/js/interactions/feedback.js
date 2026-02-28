/* ═══════════════════════════════════════════
   VYBE — Feedback Form
   Character counter and submission
   ═══════════════════════════════════════════ */

import { validateFeedback } from '../utils/validators.js';

/**
 * Initializes the feedback form.
 * Live character counter, validation, and backend submission.
 */
export function initFeedback() {
    const form = document.getElementById('feedback-form');
    const textarea = document.getElementById('feedback-text');
    const counter = document.getElementById('feedback-counter');
    const btn = document.getElementById('feedback-btn');
    const confirm = document.getElementById('feedback-confirm');

    if (!form || !textarea || !counter || !btn || !confirm) return;

    /**
     * Update character counter on each keystroke.
     */
    textarea.addEventListener('input', () => {
        const len = textarea.value.length;
        counter.textContent = `${len} / 1000`;

        // Change color when near limit
        if (len > 900) {
            counter.style.color = '#C9184A';
        } else if (len > 700) {
            counter.style.color = 'var(--gold)';
        } else {
            counter.style.color = '#444';
        }
    });

    /**
     * Handle feedback form submission.
     */
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const message = textarea.value.trim();

        // Validate feedback length
        if (!validateFeedback(message)) {
            textarea.style.borderColor = '#C9184A';
            setTimeout(() => {
                textarea.style.borderColor = '#333';
            }, 1500);
            return;
        }

        btn.textContent = 'Sending...';
        btn.disabled = true;

        try {
            const res = await fetch('/api/feedback', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message })
            });

            if (res.ok) {
                textarea.value = '';
                counter.textContent = '0 / 1000';
                confirm.style.display = 'block';
                confirm.classList.add('show');

                if (typeof gsap !== 'undefined') {
                    gsap.from(confirm, {
                        opacity: 0,
                        y: 10,
                        duration: 0.4
                    });
                }
            }
        } catch (err) {
            console.error('Feedback submission failed:', err);
            // Show success anyway for offline resilience
            textarea.value = '';
            counter.textContent = '0 / 1000';
            confirm.style.display = 'block';
            confirm.classList.add('show');
        } finally {
            btn.textContent = 'Send Feedback →';
            btn.disabled = false;
        }
    });
}
