const jwt = require('jsonwebtoken');
const User = require('../models/User');

/**
 * Authentication Middleware
 * Verifies JWT token from HTTP-only cookie and attaches user to request
 */
const authenticate = async (req, res, next) => {
    try {
        // Get token from cookie
        const token = req.cookies.token;

        // Check if token exists
        if (!token) {
            req.flash = { error: 'Please login to access this resource' };
            return res.redirect('/auth/login');
        }

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Find user by ID from token payload
        const user = await User.findById(decoded.userId).select('-password');

        if (!user) {
            req.flash = { error: 'User not found' };
            return res.redirect('/auth/login');
        }

        // Attach user to request object
        req.user = user;
        res.locals.user = user; // Make user available in views
        next();
    } catch (error) {
        console.error('Authentication error:', error.message);
        req.flash = { error: 'Invalid or expired token. Please login again.' };
        return res.redirect('/auth/login');
    }
};

/**
 * Optional Authentication Middleware
 * Attaches user to request if token exists, but doesn't redirect if not
 */
const optionalAuth = async (req, res, next) => {
    try {
        const token = req.cookies.token;

        if (token) {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            const user = await User.findById(decoded.userId).select('-password');

            if (user) {
                req.user = user;
                res.locals.user = user;
            }
        }
    } catch (error) {
        // Silently fail for optional auth
        console.log('Optional auth failed:', error.message);
    }

    next();
};

/**
 * Role-based Authorization Middleware
 * Checks if authenticated user has required role
 */
const authorize = (...roles) => {
    return (req, res, next) => {
        if (!req.user) {
            req.flash = { error: 'Please login to access this resource' };
            return res.redirect('/auth/login');
        }

        if (!roles.includes(req.user.role)) {
            req.flash = { error: 'You do not have permission to access this resource' };
            return res.redirect('/');
        }

        next();
    };
};

/**
 * Guest Middleware
 * Redirects authenticated users away from auth pages
 */
const guest = (req, res, next) => {
    const token = req.cookies.token;

    if (token) {
        try {
            jwt.verify(token, process.env.JWT_SECRET);
            return res.redirect('/');
        } catch (error) {
            // Token invalid, continue
        }
    }

    next();
};

module.exports = {
    authenticate,
    optionalAuth,
    authorize,
    guest
};
