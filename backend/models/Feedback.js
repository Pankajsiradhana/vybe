/* ═══════════════════════════════════════════
   VYBE Backend — Feedback Model
   MongoDB schema for user feedback submissions
   ═══════════════════════════════════════════ */

const mongoose = require('mongoose');

const feedbackSchema = new mongoose.Schema({
    message: {
        type: String,
        required: true,
        minlength: 4,
        maxlength: 1000
    },
    email: String,
    sessionId: String,
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Feedback', feedbackSchema);
