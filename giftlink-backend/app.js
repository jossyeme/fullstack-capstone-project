
/* jshint esversion: 8 */

require('dotenv').config();

const express = require('express');
const cors = require('cors');
const pinoHttp = require('pino-http');

const logger = require('./logger');
const connectToDatabase = require('./models/db');
const { loadData } = require('./util/import-mongo/index');

// Routes
const authRoutes = require('./routes/authRoutes');
const giftRoutes = require('./routes/giftRoutes');
const searchRoutes = require('./routes/searchRoutes');

const app = express();

const PORT = process.env.PORT || 3060;

// ============================================================
// Middleware
// ============================================================

// Enable CORS
app.use(cors());

// Parse JSON request bodies
app.use(express.json());

// HTTP request logging
app.use(
    pinoHttp({
        logger
    })
);

// ============================================================
// Routes
// ============================================================

// Authentication routes
app.use('/api/auth', authRoutes);

// Gift routes
app.use('/api/gifts', giftRoutes);

// Search routes
app.use('/api/search', searchRoutes);

// ============================================================
// Root Route
// ============================================================

app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Inside the server',
        status: 'OK'
    });
});

// ============================================================
// 404 Handler
// ============================================================

app.use((req, res) => {
    res.status(404).json({
        error: 'Route not found',
        path: req.originalUrl
    });
});

// ============================================================
// Global Error Handler
// ============================================================

app.use((err, req, res, next) => {
    logger.error(
        {
            error: err,
            method: req.method,
            url: req.originalUrl
        },
        'Unhandled server error'
    );

    res.status(err.status || 500).json({
        error: err.message || 'Internal Server Error'
    });
});

// ============================================================
// Start Application
// ============================================================

const startServer = async () => {
    try {
        // Connect to MongoDB first
        await connectToDatabase();

        logger.info('Connected to DB');

        // Load/import data if your import module provides loadData()
        if (typeof loadData === 'function') {
            try {
                await loadData();
                logger.info('Data loaded successfully');
            } catch (error) {
                logger.error(
                    {
                        error
                    },
                    'Failed to load data'
                );

                // Stop startup if initial data loading is required
                throw error;
            }
        }

        // Start Express server only after DB connection
        // and data loading have completed successfully.
        app.listen(PORT, () => {
            logger.info(`Server running on port ${PORT}`);
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        logger.error(
            {
                error
            },
            'Failed to start server'
        );

        console.error('Failed to start server:', error);

        process.exit(1);
    }
};

// Start the application
startServer();
