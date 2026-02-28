/* ═══════════════════════════════════════════
   VYBE Backend — Database Configuration
   MongoDB Atlas connection via Mongoose
   ═══════════════════════════════════════════ */

const mongoose = require('mongoose');

/**
 * Connects to MongoDB Atlas using the MONGODB_URI env variable.
 * Logs connection success or throws on failure.
 */
async function connectDB() {
    const uri = process.env.MONGODB_URI;

    if (!uri) {
        throw new Error('MONGODB_URI environment variable is not set');
    }

    await mongoose.connect(uri);
    console.log('  ✦ MongoDB connected successfully');
}

/**
 * Gracefully closes the database connection.
 * Call on process shutdown.
 */
async function disconnectDB() {
    await mongoose.disconnect();
    console.log('  ✦ MongoDB disconnected');
}

// Handle process termination
process.on('SIGINT', async () => {
    await disconnectDB();
    process.exit(0);
});

module.exports = { connectDB, disconnectDB };
