/* ═══════════════════════════════════════════
   VYBE Backend — Rate Limiter Middleware
   Prevents API abuse with sliding window
   ═══════════════════════════════════════════ */

const rateLimit = require('express-rate-limit');

/**
 * Rate limiter: max 50 requests per 15-minute window per IP.
 * Returns standard rate limit headers.
 */
module.exports = rateLimit({
    windowMs: 15 * 60 * 1000,  // 15 minutes
    max: 50,                    // max 50 requests per window
    message: {
        success: false,
        error: 'Too many requests, please try again later'
    },
    standardHeaders: true,      // Return rate limit info in headers
    legacyHeaders: false        // Disable X-RateLimit-* headers
});
