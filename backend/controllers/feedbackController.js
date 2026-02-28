/* ═══════════════════════════════════════════
   VYBE Backend — Feedback Controller
   Saves user feedback submissions
   ═══════════════════════════════════════════ */

const Feedback = require('../models/Feedback');

/**
 * Saves a feedback submission.
 * Validates message length before saving.
 */
exports.submitFeedback = async (req, res) => {
    try {
        const { message, email } = req.body;

        if (!message || message.trim().length < 4) {
            return res.status(400).json({
                success: false,
                message: 'Feedback must be at least 4 characters'
            });
        }

        if (message.length > 1000) {
            return res.status(400).json({
                success: false,
                message: 'Feedback must not exceed 1000 characters'
            });
        }

        const feedback = new Feedback({
            message: message.trim(),
            email: email || null,
            sessionId: req.ip
        });

        await feedback.save();

        res.status(201).json({
            success: true,
            message: 'Feedback received'
        });
    } catch (err) {
        console.error('Feedback error:', err);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
};
