const jwt = require('jsonwebtoken');
const User = require('../models/User');

/**
 * Generate JWT Token
 * Creates a token with userId and role in payload
 */
const generateToken = (userId, role) => {
    return jwt.sign(
        { userId, role },
        process.env.JWT_SECRET,
        { expiresIn: '7d' } // Token expires in 7 days
    );
};

/**
 * Show Registration Page
 * GET /auth/register
 */
exports.showRegister = (req, res) => {
    res.render('auth/register', {
        title: 'Register',
        error: req.query.error || null,
        success: req.query.success || null
    });
};

/**
 * Handle User Registration
 * POST /auth/register
 */
exports.register = async (req, res) => {
    try {
        // Check database connection
        const mongoose = require('mongoose');
        if (mongoose.connection.readyState !== 1) {
            return res.render('auth/register', {
                title: 'Register',
                error: 'Database connection failed. Please check server logs.',
                success: null
            });
        }

        const { username, email, password, confirmPassword } = req.body;

        // Validation
        if (!username || !email || !password || !confirmPassword) {
            return res.render('auth/register', {
                title: 'Register',
                error: 'All fields are required',
                success: null
            });
        }

        // Check if passwords match
        if (password !== confirmPassword) {
            return res.render('auth/register', {
                title: 'Register',
                error: 'Passwords do not match',
                success: null
            });
        }

        // Check if user already exists
        const existingUser = await User.findOne({
            $or: [{ email }, { username }]
        });

        if (existingUser) {
            return res.render('auth/register', {
                title: 'Register',
                error: 'Username or email already exists',
                success: null
            });
        }

        // Create new user (password will be hashed by pre-save middleware)
        const user = await User.create({
            username,
            email,
            password,
            role: 'user' // Default role
        });

        console.log(`✅ New user registered: ${user.username}`);

        // Redirect to login with success message
        res.redirect('/auth/login?success=Registration successful! Please login.');
    } catch (error) {
        console.error('Registration error:', error);
        res.render('auth/register', {
            title: 'Register',
            error: error.message || 'Registration failed. Please try again.',
            success: null
        });
    }
};

/**
 * Show Login Page
 * GET /auth/login
 */
exports.showLogin = (req, res) => {
    res.render('auth/login', {
        title: 'Login',
        error: req.query.error || null,
        success: req.query.success || null
    });
};

/**
 * Handle User Login
 * POST /auth/login
 */
exports.login = async (req, res) => {
    try {
        // Check database connection
        const mongoose = require('mongoose');
        if (mongoose.connection.readyState !== 1) {
            return res.render('auth/login', {
                title: 'Login',
                error: 'Database connection failed. Please check server logs.',
                success: null
            });
        }

        const { email, password } = req.body;

        // Validation
        if (!email || !password) {
            return res.render('auth/login', {
                title: 'Login',
                error: 'Email and password are required',
                success: null
            });
        }

        // Find user by email
        const user = await User.findOne({ email });

        if (!user) {
            return res.render('auth/login', {
                title: 'Login',
                error: 'Invalid email or password',
                success: null
            });
        }

        // Check password
        const isPasswordValid = await user.comparePassword(password);

        if (!isPasswordValid) {
            return res.render('auth/login', {
                title: 'Login',
                error: 'Invalid email or password',
                success: null
            });
        }

        // Generate JWT token with userId and role
        const token = generateToken(user._id, user.role);

        // Set HTTP-only cookie
        res.cookie('token', token, {
            httpOnly: true, // Prevents XSS attacks
            secure: process.env.NODE_ENV === 'production', // HTTPS only in production
            maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
            sameSite: 'strict' // CSRF protection
        });

        console.log(`✅ User logged in: ${user.username}`);

        // Redirect to home page
        res.redirect('/');
    } catch (error) {
        console.error('Login error:', error);
        res.render('auth/login', {
            title: 'Login',
            error: 'Login failed. Please try again.',
            success: null
        });
    }
};

/**
 * Handle User Logout
 * GET /auth/logout
 */
exports.logout = (req, res) => {
    // Clear the token cookie
    res.clearCookie('token');
    console.log('✅ User logged out');
    res.redirect('/auth/login?success=Logged out successfully');
};
