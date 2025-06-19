const express = require('express');

const router = express.Router();

const News = require('../models/News');

// GET all news

router.get('/', async (req, res) => {

try {
    const news = await News.find().sort({ date: -1 });
    res.json(news);
} catch (err) {
    res.status(500).json({ message: err.message });
}
});

// POST a new news

router.post('/', async (req, res) => {

const news = new News({
    title: req.body.title,
    summary: req.body.summary,
    content: req.body.content
});
try {
    const newNews = await news.save();
    res.status(201).json(newNews);
} catch (err) {
    res.status(400).json({ message: err.message });
}
});

// PUT update a news

router.put('/:id', async (req, res) => {

try {
    const news = await News.findById(req.params.id);
    if (!news) return res.status(404).json({ message: 'News not found' });
    news.title = req.body.title || news.title;
    news.summary = req.body.summary || news.summary;
    news.content = req.body.content || news.content;
    const updatedNews = await news.save();
    res.json(updatedNews);
} catch (err) {
    res.status(400).json({ message: err.message });
}
});

// DELETE a news

router.delete('/:id', async (req, res) => {

try {
    const news = await News.findById(req.params.id);
    if (!news) return res.status(404).json({ message: 'News not found' });
    await news.remove();
    res.json({ message: 'News deleted' });
} catch (err) {
    res.status(500).json({ message: err.message });
}
});

module.exports = router;