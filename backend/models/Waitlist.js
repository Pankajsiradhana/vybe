/* ═══════════════════════════════════════════
   VYBE Backend — Waitlist Model
   MongoDB schema for email waitlist entries
   ═══════════════════════════════════════════ */

const mongoose = require('mongoose');

const waitlistSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    },
    source: {
        type: String,
        default: 'landing-page'
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    ipAddress: String,
    userAgent: String
});

module.exports = mongoose.model('Waitlist', waitlistSchema);
