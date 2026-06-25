const express = require('express');
const router = express.Router();
const Gallery = require('../models/Gallery');
const { protect, adminOnly } = require('../middleware/auth');

// GET /api/gallery (public)
router.get('/', async (req, res) => {
  const items = await Gallery.find({ isActive: true }).sort({ createdAt: -1 });
  res.json(items);
});

// POST /api/gallery (admin)
router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const item = await Gallery.create(req.body);
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE /api/gallery/:id (admin)
router.delete('/:id', protect, adminOnly, async (req, res) => {
  await Gallery.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

module.exports = router;
