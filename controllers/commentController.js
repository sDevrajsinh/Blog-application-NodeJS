const Comment = require('../models/Comment');
const Article = require('../models/Article');

/**
 * Create Comment on Article
 * POST /articles/:id/comments
 */
exports.createComment = async (req, res) => {
    try {
        const { content } = req.body;
        const articleId = req.params.id;

        // Validation
        if (!content || content.trim().length === 0) {
            return res.redirect(`/articles/${articleId}?error=Comment cannot be empty`);
        }

        // Check if article exists
        const article = await Article.findById(articleId);
        if (!article) {
            return res.redirect('/articles?error=Article not found');
        }

        // Create comment
        const comment = await Comment.create({
            content: content.trim(),
            author: req.user._id,
            article: articleId
        });

        // Add comment reference to article
        article.comments.push(comment._id);
        await article.save();

        console.log(`✅ Comment added by ${req.user.username} on article: ${article.title}`);

        res.redirect(`/articles/${articleId}?success=Comment added successfully`);
    } catch (error) {
        console.error('Error creating comment:', error);
        res.redirect(`/articles/${req.params.id}?error=Failed to add comment`);
    }
};

/**
 * Delete Comment
 * POST /comments/:id/delete
 */
exports.deleteComment = async (req, res) => {
    try {
        const comment = await Comment.findById(req.params.id);

        if (!comment) {
            return res.redirect('/articles?error=Comment not found');
        }

        // Check if user is the comment author or admin
        if (comment.author.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.redirect(`/articles/${comment.article}?error=You can only delete your own comments`);
        }

        const articleId = comment.article;

        // Remove comment reference from article
        await Article.findByIdAndUpdate(articleId, {
            $pull: { comments: comment._id }
        });

        // Delete the comment
        await Comment.findByIdAndDelete(req.params.id);

        console.log(`✅ Comment deleted by ${req.user.username}`);

        res.redirect(`/articles/${articleId}?success=Comment deleted successfully`);
    } catch (error) {
        console.error('Error deleting comment:', error);
        res.redirect('/articles?error=Failed to delete comment');
    }
};

/**
 * Update Comment
 * POST /comments/:id/edit
 */
exports.updateComment = async (req, res) => {
    try {
        const { content } = req.body;
        const comment = await Comment.findById(req.params.id);

        if (!comment) {
            return res.redirect('/articles?error=Comment not found');
        }

        // Check if user is the comment author
        if (comment.author.toString() !== req.user._id.toString()) {
            return res.redirect(`/articles/${comment.article}?error=You can only edit your own comments`);
        }

        // Validation
        if (!content || content.trim().length === 0) {
            return res.redirect(`/articles/${comment.article}?error=Comment cannot be empty`);
        }

        // Update comment
        comment.content = content.trim();
        await comment.save();

        console.log(`✅ Comment updated by ${req.user.username}`);

        res.redirect(`/articles/${comment.article}?success=Comment updated successfully`);
    } catch (error) {
        console.error('Error updating comment:', error);
        res.redirect('/articles?error=Failed to update comment');
    }
};
