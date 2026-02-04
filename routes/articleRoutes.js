const express = require('express');
const router = express.Router();
const articleController = require('../controllers/articleController');
const { authenticate, optionalAuth } = require('../middleware/auth');

/**
 * Article Routes
 * All routes are prefixed with /articles
 */

// Public routes (with optional auth for navbar)
router.get('/', optionalAuth, articleController.getAllArticles);
router.get('/view/:id', optionalAuth, articleController.getArticle);

// Protected routes (require authentication)
router.get('/my', authenticate, articleController.getMyArticles);
router.get('/create', authenticate, articleController.showCreateForm);
router.post('/create', authenticate, articleController.createArticle);
router.get('/:id/edit', authenticate, articleController.showEditForm);
router.post('/:id/edit', authenticate, articleController.updateArticle);
router.post('/:id/delete', authenticate, articleController.deleteArticle);

// Single article view (must be last to avoid conflicts)
router.get('/:id', optionalAuth, articleController.getArticle);

module.exports = router;
