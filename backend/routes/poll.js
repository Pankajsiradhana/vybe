/* ═══════════════════════════════════════════
   VYBE Backend — Poll Routes
   POST /api/poll — submit a vote
   GET  /api/poll/results — get aggregated results
   ═══════════════════════════════════════════ */

const express = require('express');
const router = express.Router();
const { submitVote, getResults } = require('../controllers/pollController');

router.post('/', submitVote);
router.get('/results', getResults);

module.exports = router;
