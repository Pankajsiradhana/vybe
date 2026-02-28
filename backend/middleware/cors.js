/* ═══════════════════════════════════════════
   VYBE Backend — CORS Middleware
   Cross-Origin Resource Sharing configuration
   ═══════════════════════════════════════════ */

const cors = require('cors');

/**
 * CORS configuration allowing frontend origin.
 * Only GET and POST methods permitted.
 */
module.exports = cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type']
});
