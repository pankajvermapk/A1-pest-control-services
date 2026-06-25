const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const { protect, adminOnly } = require('../middleware/auth');
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
});

// POST /api/bookings (public)
router.post('/', async (req, res) => {
  try {
    const booking = await Booking.create(req.body);
    if (req.body.email) {
      await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: req.body.email,
        subject: 'Booking Confirmed - A1 Pest Control',
        html: `<h2>Booking Confirmed! 🐛</h2>
          <p>Dear ${booking.name},</p>
          <p>Your booking for <strong>${booking.service}</strong> on <strong>${new Date(booking.date).toDateString()}</strong> at <strong>${booking.timeSlot}</strong> has been received.</p>
          <p>We will contact you shortly at <strong>${booking.phone}</strong>.</p>
          <br/><p>— A1 Pest Control Team | 099114 28592</p>`,
      }).catch(() => {});
    }
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.ADMIN_EMAIL,
      subject: `New Booking: ${booking.service} - ${booking.name}`,
      html: `<h3>New Booking Received</h3>
        <p><b>Name:</b> ${booking.name}</p>
        <p><b>Phone:</b> ${booking.phone}</p>
        <p><b>Service:</b> ${booking.service}</p>
        <p><b>Date:</b> ${new Date(booking.date).toDateString()} ${booking.timeSlot}</p>
        <p><b>Address:</b> ${booking.address}</p>`,
    }).catch(() => {});
    res.status(201).json({ success: true, booking });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// GET /api/bookings (admin)
router.get('/', protect, adminOnly, async (req, res) => {
  const { status, page = 1, limit = 20 } = req.query;
  const filter = status ? { status } : {};
  const bookings = await Booking.find(filter)
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(Number(limit));
  const total = await Booking.countDocuments(filter);
  res.json({ bookings, total, page: Number(page) });
});

// PATCH /api/bookings/:id/status (admin)
router.patch('/:id/status', protect, adminOnly, async (req, res) => {
  try {
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.json(booking);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE /api/bookings/:id (admin)
router.delete('/:id', protect, adminOnly, async (req, res) => {
  await Booking.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

module.exports = router;
