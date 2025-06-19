const express = require('express');
const router = express.Router();
const axios = require('axios');
const cheerio = require('cheerio');
const PressRelease = require('../models/PressRelease');

// GET all press releases
router.get('/', async (req, res) => {
    try {
        const pressReleases = await PressRelease.find().sort({ date: -1 });
        res.json(pressReleases);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST a new press release
router.post('/', async (req, res) => {
    const pressRelease = new PressRelease({
        title: req.body.title,
        content: req.body.content,
        source_url: req.body.source_url,
        language: req.body.language || 'en'
    });

    try {
        const newPressRelease = await pressRelease.save();
        res.status(201).json(newPressRelease);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Fetch press releases from cyber bureau
router.get('/fetch-external', async (req, res) => {
    try {
        const response = await axios.get('https://cyberbureau.nepalpolice.gov.np/news/press-releases/', {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
            }
        });
        const $ = cheerio.load(response.data);
        
        const pressReleases = [];
        
        // Try multiple selectors to find press release content
        const selectors = [
            '.news-item',
            '.press-release',
            '.post',
            '.article',
            '.content-item',
            'article',
            '.news-list-item'
        ];
        
        let found = false;
        for (const selector of selectors) {
            $(selector).each((i, element) => {
                if (i >= 10) return false; // Limit to 10 items
                
                const $element = $(element);
                let title = $element.find('h1, h2, h3, h4, .title, .headline').first().text().trim();
                let content = $element.find('p, .content, .description, .excerpt').first().text().trim();
                let link = $element.find('a').first().attr('href');
                
                // If no title found in child elements, try the element itself
                if (!title) {
                    title = $element.text().trim().split('\n')[0];
                }
                
                // Clean up content
                if (content && content.length > 500) {
                    content = content.substring(0, 500) + '...';
                }
                
                // Construct full URL if relative
                if (link && !link.startsWith('http')) {
                    link = 'https://cyberbureau.nepalpolice.gov.np' + (link.startsWith('/') ? link : '/' + link);
                }
                
                if (title && title.length > 10) {
                    pressReleases.push({
                        title: title.substring(0, 200), // Limit title length
                        content: content || 'Press release from Nepal Police Cyber Bureau',
                        source_url: link || 'https://cyberbureau.nepalpolice.gov.np/news/press-releases/',
                        language: 'en'
                    });
                    found = true;
                }
            });
            
            if (found && pressReleases.length > 0) break;
        }
        
        // If no specific content found, create a generic entry
        if (pressReleases.length === 0) {
            pressReleases.push({
                title: 'Latest Press Releases - Nepal Police Cyber Bureau',
                content: 'Visit the Nepal Police Cyber Bureau website for the latest press releases and updates on cybersecurity matters.',
                source_url: 'https://cyberbureau.nepalpolice.gov.np/news/press-releases/',
                language: 'en'
            });
        }

        // Save fetched press releases to database
        const savedReleases = await Promise.all(
            pressReleases.map(async (release) => {
                const exists = await PressRelease.findOne({ title: release.title });
                if (!exists) {
                    const newRelease = new PressRelease(release);
                    return newRelease.save();
                }
                return exists;
            })
        );

        res.json(savedReleases.filter(release => release !== null));
    } catch (err) {
        console.error('Error fetching external press releases:', err);
        res.status(500).json({ message: err.message });
    }
});

// DELETE a press release
router.delete('/:id', async (req, res) => {
    try {
        const pressRelease = await PressRelease.findById(req.params.id);
        if (!pressRelease) return res.status(404).json({ message: 'Press release not found' });
        
        await pressRelease.remove();
        res.json({ message: 'Press release deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
