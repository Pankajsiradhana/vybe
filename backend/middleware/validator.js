/* ═══════════════════════════════════════════
   VYBE Backend — Validation Middleware
   Express-validator based request validation
   ═══════════════════════════════════════════ */

const { body, validationResult } = require('express-validator');

/**
 * Validates waitlist email submission.
 */
exports.validateWaitlistEmail = [
    body('email')
        .isEmail()
        .withMessage('Valid email is required')
        .normalizeEmail(),
    handleValidationErrors
];

/**
 * Validates poll vote submission.
 */
exports.validatePollVote = [
    body('question')
        .isIn(['idea-validation', 'feature-priority', 'pain-point'])
        .withMessage('Invalid question category'),
    body('answer')
        .notEmpty()
        .withMessage('Answer is required'),
    handleValidationErrors
];

/**
 * Validates feedback submission.
 */
exports.validateFeedback = [
    body('message')
        .isLength({ min: 4, max: 1000 })
        .withMessage('Feedback must be 4-1000 characters'),
    handleValidationErrors
];

/**
 * Middleware that checks for validation errors.
 * Returns 400 with error details if validation fails.
 */
function handleValidationErrors(req, res, next) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            errors: errors.array().map(e => e.msg)
        });
    }
    next();
}
