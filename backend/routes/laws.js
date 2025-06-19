
const express = require('express');

const router = express.Router();

const Law = require('../models/Law');


// GET all laws

router.get('/', async (req, res) => {
  try {
    const category = req.query.category;
    let laws;
    if (category) {
      laws = await Law.find({ category });
    } else {
      laws = await Law.find();
    }
    res.json(laws);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add a law

router.post('/', async (req, res) => {
  const law = new Law({
    title: req.body.title,
    description: req.body.description,
    category: req.body.category
  });
  try {
    const newLaw = await law.save();
    res.status(201).json(newLaw);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Update a law

router.put('/:id', async (req, res) => {
  try {
    const law = await Law.findById(req.params.id);
    if (!law) return res.status(404).json({ message: 'Law not found' });
    law.title = req.body.title || law.title;
    law.description = req.body.description || law.description;
    law.category = req.body.category || law.category;
    const updatedLaw = await law.save();
    res.json(updatedLaw);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Delete a law

router.delete('/:id', async (req, res) => {

try {
    const law = await Law.findById(req.params.id);
    if (!law) return res.status(404).json({ message: 'Law not found' });
    await law.remove();
    res.json({ message: 'Law deleted' });
} catch (err) {
    res.status(500).json({ message: err.message });
}
});

module.exports = router;