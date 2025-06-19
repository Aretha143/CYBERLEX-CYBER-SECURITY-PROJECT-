const mongoose = require('mongoose');

const PressReleaseSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    content: {
        type: String,
        required: true
    },
    date: {
        type: Date,
        default: Date.now
    },
    source_url: {
        type: String,
        required: true
    },
    language: {
        type: String,
        enum: ['en', 'np'],
        default: 'en'
    }
}, { 
    timestamps: true,
    collection: 'pressreleases' // Explicitly set collection name
});

// Add text index for better search performance
PressReleaseSchema.index({ title: 'text', content: 'text' });

module.exports = mongoose.model('PressRelease', PressReleaseSchema);
