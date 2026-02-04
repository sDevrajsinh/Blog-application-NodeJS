require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');
const path = require('path');
const connectDB = require('./config/database');

// Initialize Express app
const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(cookieParser());

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// View engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Make user available in all views
app.use((req, res, next) => {
    res.locals.user = null; // Will be set by auth middleware if logged in
    next();
});

// Import routes
const authRoutes = require('./routes/authRoutes');
const articleRoutes = require('./routes/articleRoutes');
const commentRoutes = require('./routes/commentRoutes');

// Use routes
app.use('/auth', authRoutes);
app.use('/articles', articleRoutes);
app.use('/', commentRoutes); // Comment routes are at root level

// Home route - redirect to all articles
app.get('/', (req, res) => {
    res.redirect('/articles');
});

// 404 handler
app.use((req, res) => {
    res.status(404).render('404', {
        title: '404 - Page Not Found'
    });
});

// Error handler
app.use((err, req, res, next) => {
    console.error('Server Error:', err);
    res.status(500).render('error', {
        title: 'Error',
        error: process.env.NODE_ENV === 'development' ? err : {}
    });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`\n🚀 Server running on http://localhost:${PORT}`);
    console.log(`📝 Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log(`\n📌 Available routes:`);
    console.log(`   - Home: http://localhost:${PORT}/`);
    console.log(`   - Login: http://localhost:${PORT}/auth/login`);
    console.log(`   - Register: http://localhost:${PORT}/auth/register`);
    console.log(`   - All Articles: http://localhost:${PORT}/articles`);
    console.log(`\n✨ Happy blogging!\n`);
});
