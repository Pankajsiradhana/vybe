/* ═══════════════════════════════════════════
   VYBE — Validators
   Email and feedback validation functions
   ═══════════════════════════════════════════ */

/**
 * Validates an email address format.
 * @param {string} email - Email address to validate
 * @returns {boolean} True if valid email format
 */
export function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Validates feedback text length.
 * Must be between 4 and 1000 characters after trimming.
 * @param {string} text - Feedback text to validate
 * @returns {boolean} True if valid length
 */
export function validateFeedback(text) {
    const trimmed = text.trim();
    return trimmed.length >= 4 && trimmed.length <= 1000;
}
