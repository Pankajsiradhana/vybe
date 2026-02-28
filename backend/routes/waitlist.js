/* ═══════════════════════════════════════════
   VYBE Backend — Waitlist Routes
   POST /api/waitlist — add to waitlist
   GET  /api/waitlist/count — get total count
   ═══════════════════════════════════════════ */

const express = require('express');
const router = express.Router();
const { addToWaitlist, getWaitlistCount } = require('../controllers/waitlistController');

router.post('/', addToWaitlist);
router.get('/count', getWaitlistCount);

module.exports = router;
