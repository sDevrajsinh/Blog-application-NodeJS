const mongoose = require('mongoose');

/**
 * Article Schema
 * Stores blog articles with author reference and comments
 */
const articleSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Article title is required'],
        trim: true,
        minlength: [5, 'Title must be at least 5 characters long'],
        maxlength: [200, 'Title cannot exceed 200 characters']
    },
    content: {
        type: String,
        required: [true, 'Article content is required'],
        minlength: [20, 'Content must be at least 20 characters long']
    },
    excerpt: {
        type: String,
        maxlength: [300, 'Excerpt cannot exceed 300 characters']
    },
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    // Reference to comments on this article
    comments: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Comment'
    }],
    tags: [{
        type: String,
        trim: true
    }],
    status: {
        type: String,
        enum: ['draft', 'published'],
        default: 'published'
    },
    views: {
        type: Number,
        default: 0
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

/**
 * Pre-save middleware to generate excerpt if not provided
 */
articleSchema.pre('save', function (next) {
    if (!this.excerpt && this.content) {
        // Create excerpt from first 150 characters of content
        this.excerpt = this.content.substring(0, 150) + '...';
    }
    next();
});

/**
 * Virtual for article URL
 */
articleSchema.virtual('url').get(function () {
    return `/articles/${this._id}`;
});

module.exports = mongoose.model('Article', articleSchema);
