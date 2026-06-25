const express = require('express');
const router = express.Router();
const Review = require('../models/Review');
const { protect, adminOnly } = require('../middleware/auth');

// GET /api/reviews (public - approved only)
router.get('/', async (req, res) => {
  const reviews = await Review.find({ isApproved: true }).sort({ createdAt: -1 });
  res.json(reviews);
});

// POST /api/reviews (public)
router.post('/', async (req, res) => {
  try {
    await Review.create({ ...req.body, isApproved: false });
    res.status(201).json({ success: true, message: 'Review submitted for approval' });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// GET /api/reviews/admin/all (admin)
router.get('/admin/all', protect, adminOnly, async (req, res) => {
  const reviews = await Review.find().sort({ createdAt: -1 });
  res.json(reviews);
});

// PATCH /api/reviews/:id/approve (admin)
router.patch('/:id/approve', protect, adminOnly, async (req, res) => {
  const review = await Review.findByIdAndUpdate(req.params.id, { isApproved: true }, { new: true });
  res.json(review);
});

// DELETE /api/reviews/:id (admin)
router.delete('/:id', protect, adminOnly, async (req, res) => {
  await Review.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

module.exports = router;
