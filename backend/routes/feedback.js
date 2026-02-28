/* ═══════════════════════════════════════════
   VYBE Backend — Feedback Routes
   POST /api/feedback — submit feedback
   ═══════════════════════════════════════════ */

const express = require('express');
const router = express.Router();
const { submitFeedback } = require('../controllers/feedbackController');

router.post('/', submitFeedback);

module.exports = router;
