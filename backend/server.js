/* ═══════════════════════════════════════════
   VYBE Backend — Express Server
   Main entry point for the API server
   ═══════════════════════════════════════════ */

require('dotenv').config();

const express = require('express');
const path = require('path');
const corsMiddleware = require('./middleware/cors');
const rateLimiter = require('./middleware/rateLimiter');
const { connectDB } = require('./config/database');

const waitlistRoutes = require('./routes/waitlist');
const pollRoutes = require('./routes/poll');
const feedbackRoutes = require('./routes/feedback');

const app = express();

// ── Middleware ──
app.use(corsMiddleware);
app.use(express.json({ limit: '10kb' }));

// Serve frontend static files
app.use(express.static(path.join(__dirname, '../frontend')));

// Rate limit all API routes
app.use('/api/', rateLimiter);

// ── API Routes ──
app.use('/api/waitlist', waitlistRoutes);
app.use('/api/poll', pollRoutes);
app.use('/api/feedback', feedbackRoutes);

// ── Health Check ──
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ── Catch-all: serve frontend for any non-API route ──
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// ── Error Handler ──
app.use((err, req, res, next) => {
    console.error('Server error:', err);
    res.status(500).json({
        success: false,
        message: process.env.NODE_ENV === 'production'
            ? 'Internal server error'
            : err.message
    });
});

// ── Start Server ──
const PORT = process.env.PORT || 3000;

connectDB()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`\n  ✦ VYBE server running on port ${PORT}`);
            console.log(`  ✦ Frontend: http://localhost:${PORT}`);
            console.log(`  ✦ API: http://localhost:${PORT}/api\n`);
        });
    })
    .catch((err) => {
        console.error('Failed to connect to database:', err.message);
        console.log('\n  Starting server without database connection...\n');
        app.listen(PORT, () => {
            console.log(`  ✦ VYBE server running on port ${PORT} (no DB)`);
            console.log(`  ✦ Frontend: http://localhost:${PORT}\n`);
        });
    });
