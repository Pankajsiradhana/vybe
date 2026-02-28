/* ═══════════════════════════════════════════
   VYBE Backend — PollVote Model
   MongoDB schema for community poll votes
   ═══════════════════════════════════════════ */

const mongoose = require('mongoose');

const pollVoteSchema = new mongoose.Schema({
    question: {
        type: String,
        required: true,
        enum: ['idea-validation', 'feature-priority', 'pain-point']
    },
    answer: {
        type: String,
        required: true
    },
    sessionId: String,
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('PollVote', pollVoteSchema);
