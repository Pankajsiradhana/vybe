/* ═══════════════════════════════════════════
   VYBE Backend — Poll Controller
   Records community poll votes
   ═══════════════════════════════════════════ */

const PollVote = require('../models/PollVote');

/**
 * Records a poll vote.
 * Accepts question category and selected answer.
 */
exports.submitVote = async (req, res) => {
    try {
        const { question, answer } = req.body;

        if (!question || !answer) {
            return res.status(400).json({
                success: false,
                message: 'Question and answer are required'
            });
        }

        const vote = new PollVote({
            question,
            answer,
            sessionId: req.ip // Simple session tracking by IP
        });

        await vote.save();

        res.status(201).json({
            success: true,
            message: 'Vote recorded'
        });
    } catch (err) {
        console.error('Poll vote error:', err);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
};

/**
 * Returns aggregated poll results grouped by question and answer.
 */
exports.getResults = async (req, res) => {
    try {
        const results = await PollVote.aggregate([
            {
                $group: {
                    _id: { question: '$question', answer: '$answer' },
                    count: { $sum: 1 }
                }
            },
            { $sort: { '_id.question': 1, count: -1 } }
        ]);

        res.json({ results });
    } catch (err) {
        console.error('Poll results error:', err);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
};
