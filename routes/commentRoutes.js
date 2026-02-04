const express = require('express');
const router = express.Router();
const commentController = require('../controllers/commentController');
const { authenticate } = require('../middleware/auth');

/**
 * Comment Routes
 * All routes require authentication
 */

// Create comment on article
router.post('/articles/:id/comments', authenticate, commentController.createComment);

// Update and delete comments
router.post('/comments/:id/edit', authenticate, commentController.updateComment);
router.post('/comments/:id/delete', authenticate, commentController.deleteComment);

module.exports = router;
