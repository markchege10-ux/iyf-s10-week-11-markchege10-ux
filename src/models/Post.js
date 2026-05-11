// src/models/Post.js
const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Title is required'],
        trim: true,
        minlength: [3, 'Title must be at least 3 characters'],
        maxlength: [200, 'Title cannot exceed 200 characters']
    },
    content: {
        type: String,
        required: [true, 'Content is required'],
        minlength: [10, 'Content must be at least 10 characters']
    },
    author: {
        type: mongoose.Schema.Types.ObjectId,  // ✅ linked to User, not plain String
        ref: 'User',
        required: [true, 'Author is required']
    },
    likes: { type: Number, default: 0 },
    tags: [{ type: String, trim: true }],
    published: { type: Boolean, default: true },
    comments: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Comment' }]  // ✅ moved inside schema
}, { timestamps: true });

// Text search index
postSchema.index({ title: 'text', content: 'text' });

// Virtual to populate comments with full comment objects
postSchema.virtual('commentList', {
    ref: 'Comment',
    localField: '_id',
    foreignField: 'post'
});

// Include virtuals when converting to JSON
postSchema.set('toJSON', { virtuals: true });

// Instance method — like a post
postSchema.methods.like = function () {
    this.likes++;
    return this.save();
};

// Static method — find posts by author name
postSchema.statics.findByAuthor = function (author) {
    return this.find({ author: new RegExp(author, 'i') });
};

module.exports = mongoose.model('Post', postSchema);