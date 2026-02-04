const Article = require('../models/Article');
const User = require('../models/User');
const Comment = require('../models/Comment');

/**
 * Show All Articles (Public)
 * GET /articles
 */
exports.getAllArticles = async (req, res) => {
    try {
        // Fetch all published articles with author details
        const articles = await Article.find({ status: 'published' })
            .populate('author', 'username email role')
            .populate({
                path: 'comments',
                populate: { path: 'author', select: 'username' }
            })
            .sort({ createdAt: -1 });

        res.render('articles/articleList', {
            title: 'All Articles',
            articles,
            error: req.query.error || null,
            success: req.query.success || null
        });
    } catch (error) {
        console.error('Error fetching articles:', error);
        res.render('articles/articleList', {
            title: 'All Articles',
            articles: [],
            error: 'Failed to load articles',
            success: null
        });
    }
};

/**
 * Show Single Article with Comments
 * GET /articles/:id
 */
exports.getArticle = async (req, res) => {
    try {
        const article = await Article.findById(req.params.id)
            .populate('author', 'username email role')
            .populate({
                path: 'comments',
                populate: { path: 'author', select: 'username' },
                options: { sort: { createdAt: -1 } }
            });

        if (!article) {
            return res.redirect('/articles?error=Article not found');
        }

        // Increment view count
        article.views += 1;
        await article.save();

        res.render('articles/articleItem', {
            title: article.title,
            article,
            error: req.query.error || null,
            success: req.query.success || null
        });
    } catch (error) {
        console.error('Error fetching article:', error);
        res.redirect('/articles?error=Failed to load article');
    }
};

/**
 * Show User's Own Articles
 * GET /articles/my
 */
exports.getMyArticles = async (req, res) => {
    try {
        // Fetch articles created by logged-in user
        const articles = await Article.find({ author: req.user._id })
            .populate('author', 'username email')
            .populate('comments')
            .sort({ createdAt: -1 });

        res.render('articles/myArticles', {
            title: 'My Articles',
            articles,
            error: req.query.error || null,
            success: req.query.success || null
        });
    } catch (error) {
        console.error('Error fetching my articles:', error);
        res.render('articles/myArticles', {
            title: 'My Articles',
            articles: [],
            error: 'Failed to load your articles',
            success: null
        });
    }
};

/**
 * Show Create Article Form
 * GET /articles/create
 */
exports.showCreateForm = (req, res) => {
    res.render('articles/articleForm', {
        title: 'Create Article',
        article: null,
        error: req.query.error || null,
        success: null
    });
};

/**
 * Create New Article
 * POST /articles/create
 */
exports.createArticle = async (req, res) => {
    try {
        const { title, content, tags, status } = req.body;

        // Validation
        if (!title || !content) {
            return res.render('articles/articleForm', {
                title: 'Create Article',
                article: null,
                error: 'Title and content are required',
                success: null
            });
        }

        // Process tags (convert comma-separated string to array)
        const tagArray = tags ? tags.split(',').map(tag => tag.trim()).filter(tag => tag) : [];

        // Create article
        const article = await Article.create({
            title,
            content,
            tags: tagArray,
            status: status || 'published',
            author: req.user._id
        });

        // Add article reference to user
        await User.findByIdAndUpdate(req.user._id, {
            $push: { articles: article._id }
        });

        console.log(`✅ Article created: ${article.title} by ${req.user.username}`);

        res.redirect(`/articles/${article._id}?success=Article created successfully`);
    } catch (error) {
        console.error('Error creating article:', error);
        res.render('articles/articleForm', {
            title: 'Create Article',
            article: null,
            error: error.message || 'Failed to create article',
            success: null
        });
    }
};

/**
 * Show Edit Article Form
 * GET /articles/:id/edit
 */
exports.showEditForm = async (req, res) => {
    try {
        const article = await Article.findById(req.params.id);

        if (!article) {
            return res.redirect('/articles/my?error=Article not found');
        }

        // Check if user is the author or admin
        if (article.author.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.redirect('/articles/my?error=You can only edit your own articles');
        }

        res.render('articles/articleForm', {
            title: 'Edit Article',
            article,
            error: req.query.error || null,
            success: null
        });
    } catch (error) {
        console.error('Error loading edit form:', error);
        res.redirect('/articles/my?error=Failed to load article');
    }
};

/**
 * Update Article
 * POST /articles/:id/edit
 */
exports.updateArticle = async (req, res) => {
    try {
        const { title, content, tags, status } = req.body;
        const article = await Article.findById(req.params.id);

        if (!article) {
            return res.redirect('/articles/my?error=Article not found');
        }

        // Check if user is the author or admin
        if (article.author.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.redirect('/articles/my?error=You can only edit your own articles');
        }

        // Process tags
        const tagArray = tags ? tags.split(',').map(tag => tag.trim()).filter(tag => tag) : [];

        // Update article
        article.title = title;
        article.content = content;
        article.tags = tagArray;
        article.status = status || 'published';
        article.updatedAt = Date.now();

        await article.save();

        console.log(`✅ Article updated: ${article.title}`);

        res.redirect(`/articles/${article._id}?success=Article updated successfully`);
    } catch (error) {
        console.error('Error updating article:', error);
        res.redirect(`/articles/${req.params.id}/edit?error=Failed to update article`);
    }
};

/**
 * Delete Article
 * POST /articles/:id/delete
 */
exports.deleteArticle = async (req, res) => {
    try {
        const article = await Article.findById(req.params.id);

        if (!article) {
            return res.redirect('/articles/my?error=Article not found');
        }

        // Check if user is the author or admin
        if (article.author.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.redirect('/articles/my?error=You can only delete your own articles');
        }

        // Delete all comments associated with this article
        await Comment.deleteMany({ article: article._id });

        // Remove article reference from user
        await User.findByIdAndUpdate(article.author, {
            $pull: { articles: article._id }
        });

        // Delete the article
        await Article.findByIdAndDelete(req.params.id);

        console.log(`✅ Article deleted: ${article.title}`);

        res.redirect('/articles/my?success=Article deleted successfully');
    } catch (error) {
        console.error('Error deleting article:', error);
        res.redirect('/articles/my?error=Failed to delete article');
    }
};
