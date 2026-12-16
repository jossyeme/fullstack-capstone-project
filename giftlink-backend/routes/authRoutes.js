```js
const express = require('express');
const bcryptjs = require('bcryptjs');
const jwt = require('jsonwebtoken');
const connectToDatabase = require('../models/db');
const router = express.Router();
const dotenv = require('dotenv');
const pino = require('pino');

dotenv.config();

const logger = pino();

// Create JWT secret
const JWT_SECRET = process.env.JWT_SECRET;

// ==============================
// REGISTER ENDPOINT
// ==============================
router.post('/register', async (req, res) => {
    try {
        // Connect to giftsdb in MongoDB
        const db = await connectToDatabase();

        // Access the users collection
        const collection = db.collection('users');

        // Check if email already exists
        const existingEmail = await collection.findOne({
            email: req.body.email
        });

        if (existingEmail) {
            logger.error('Email id already exists');

            return res.status(400).json({
                error: 'Email id already exists'
            });
        }

        // Generate salt
        const salt = await bcryptjs.genSalt(10);

        // Hash password
        const hash = await bcryptjs.hash(
            req.body.password,
            salt
        );

        const email = req.body.email;

        // Save user details
        const newUser = await collection.insertOne({
            email: req.body.email,
            firstName: req.body.firstName,
            lastName: req.body.lastName,
            password: hash,
            createdAt: new Date()
        });

        // Create JWT payload
        const payload = {
            user: {
                id: newUser.insertedId
            }
        };

        // Create JWT token
        const authtoken = jwt.sign(
            payload,
            JWT_SECRET
        );

        logger.info('User registered successfully');

        // Send response
        return res.status(200).json({
            authtoken,
            email
        });

    } catch (e) {
        logger.error(e);

        return res.status(500).json({
            error: 'Internal server error'
        });
    }
});


// ==============================
// LOGIN ENDPOINT
// ==============================
router.post('/login', async (req, res) => {
    console.log('\n\n Inside login');

    try {
        // Connect to database
        const db = await connectToDatabase();

        // Access users collection
        const collection = db.collection('users');

        // Find user by email
        const theUser = await collection.findOne({
            email: req.body.email
        });

        // Check if user exists
        if (theUser) {

            // Compare password
            const result = await bcryptjs.compare(
                req.body.password,
                theUser.password
            );

            // Password is incorrect
            if (!result) {
                logger.error('Passwords do not match');

                return res.status(404).json({
                    error: 'Wrong password'
                });
            }

            // Create JWT payload
            const payload = {
                user: {
                    id: theUser._id.toString()
                }
            };

            // Get user information
            const userName = theUser.firstName;
            const userEmail = theUser.email;

            // Create JWT token
            const authtoken = jwt.sign(
                payload,
                JWT_SECRET
            );

            logger.info('User logged in successfully');

            // Send response
            return res.status(200).json({
                authtoken,
                userName,
                userEmail
            });

        } else {

            // User does not exist
            logger.error('User not found');

            return res.status(404).json({
                error: 'User not found'
            });
        }

    } catch (e) {
        logger.error(e);

        return res.status(500).json({
            error: 'Internal server error',
            details: e.message
        });
    }
});


// Export router
module.exports = router;
```
