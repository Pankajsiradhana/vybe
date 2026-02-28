/* ═══════════════════════════════════════════
   VYBE Backend — Waitlist Controller
   Handles waitlist add and count operations
   ═══════════════════════════════════════════ */

const Waitlist = require('../models/Waitlist');

/**
 * Adds an email to the waitlist.
 * If the email already exists, returns success silently.
 * Captures IP address and user agent for analytics.
 */
exports.addToWaitlist = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({
                success: false,
                message: 'Email is required'
            });
        }

        // Check for duplicate silently — don't reveal existence
        const existing = await Waitlist.findOne({ email: email.toLowerCase().trim() });
        if (existing) {
            return res.status(200).json({
                success: true,
                message: 'Already registered'
            });
        }

        const entry = new Waitlist({
            email,
            ipAddress: req.ip,
            userAgent: req.headers['user-agent']
        });

        await entry.save();

        res.status(201).json({
            success: true,
            message: 'Added to waitlist'
        });
    } catch (err) {
        console.error('Waitlist error:', err);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
};

/**
 * Returns the total count of waitlist signups.
 * Useful for social proof display.
 */
exports.getWaitlistCount = async (req, res) => {
    try {
        const count = await Waitlist.countDocuments();
        res.json({ count });
    } catch (err) {
        console.error('Waitlist count error:', err);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
};
