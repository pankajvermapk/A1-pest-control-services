const express = require('express');
const router = express.Router();
const Service = require('../models/Service');
const { protect, adminOnly } = require('../middleware/auth');

// GET /api/services (public)
router.get('/', async (req, res) => {
  const services = await Service.find({ isActive: true }).sort({ order: 1 });
  res.json(services);
});

// GET /api/services/:slug (public)
router.get('/:slug', async (req, res) => {
  const service = await Service.findOne({ slug: req.params.slug });
  if (!service) return res.status(404).json({ message: 'Not found' });
  res.json(service);
});

// POST /api/services (admin)
router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const service = await Service.create(req.body);
    res.status(201).json(service);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT /api/services/:id (admin)
router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const service = await Service.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(service);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE /api/services/:id (admin)
router.delete('/:id', protect, adminOnly, async (req, res) => {
  await Service.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

// POST /api/services/seed/init (admin)
router.post('/seed/init', protect, adminOnly, async (req, res) => {
  const defaultServices = [
    { name: 'Cockroach Control', slug: 'cockroach-control', icon: '🪳', description: 'Complete elimination of cockroaches from kitchen, bathroom and all areas.', pricing: { residential: 999, commercial: 2499, industrial: 4999 }, features: ['Gel Treatment', '90 Day Guarantee', 'No Chemical Smell', 'Safe for Kids'], order: 1 },
    { name: 'Termite Treatment', slug: 'termite-treatment', icon: '🐜', description: 'Anti-termite soil treatment and wood treatment to protect your property.', pricing: { residential: 1999, commercial: 4999, industrial: 9999 }, features: ['Soil Treatment', '1 Year Warranty', 'Drilling Method', 'Anti-Termite Chemicals'], order: 2 },
    { name: 'Bed Bug Control', slug: 'bed-bug-control', icon: '🛏️', description: 'Heat and chemical treatment to completely remove bed bugs.', pricing: { residential: 1499, commercial: 3499, industrial: 6999 }, features: ['Heat Treatment', 'Chemical Spray', '60 Day Guarantee', 'Mattress Safe'], order: 3 },
    { name: 'Mosquito Control', slug: 'mosquito-control', icon: '🦟', description: 'Indoor and outdoor mosquito fogging and larvicide treatment.', pricing: { residential: 799, commercial: 1999, industrial: 3999 }, features: ['Fogging', 'Larvicide', 'Anti-Dengue', 'Monthly Plans'], order: 4 },
    { name: 'Rodent Control', slug: 'rodent-control', icon: '🐀', description: 'Rat and mice control using traps, bait stations and exclusion.', pricing: { residential: 1299, commercial: 2999, industrial: 5999 }, features: ['Bait Stations', 'Glue Traps', 'Entry Sealing', 'Follow-up Visits'], order: 5 },
    { name: 'General Pest Control', slug: 'general-pest-control', icon: '🐛', description: 'Complete general pest treatment covering all common household pests.', pricing: { residential: 699, commercial: 1699, industrial: 2999 }, features: ['All Pests Covered', 'Odorless Spray', 'Child Safe', 'Quick Service'], order: 6 },
  ];
  await Service.deleteMany({});
  await Service.insertMany(defaultServices);
  res.json({ message: 'Services seeded', count: defaultServices.length });
});

module.exports = router;
