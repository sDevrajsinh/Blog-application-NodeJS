const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { guest } = require('../middleware/auth');

/**
 * Authentication Routes
 * All routes are prefixed with /auth
 */

// Registration routes
router.get('/register', guest, authController.showRegister);
router.post('/register', guest, authController.register);

// Login routes
router.get('/login', guest, authController.showLogin);
router.post('/login', guest, authController.login);

// Logout route
router.get('/logout', authController.logout);

module.exports = router;
