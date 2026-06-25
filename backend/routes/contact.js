const express = require('express');
const router = express.Router();
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
});

// POST /api/contact
router.post('/', async (req, res) => {
  const { name, phone, email, message, service } = req.body;
  if (!name || !phone) return res.status(400).json({ message: 'Name and phone required' });
  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.ADMIN_EMAIL,
      subject: `New Enquiry from ${name} - A1 Pest Control`,
      html: `
        <h3>New Contact Form Enquiry</h3>
        <p><b>Name:</b> ${name}</p>
        <p><b>Phone:</b> ${phone}</p>
        <p><b>Email:</b> ${email || 'N/A'}</p>
        <p><b>Service:</b> ${service || 'General'}</p>
        <p><b>Message:</b> ${message || 'N/A'}</p>
      `,
    });
    res.json({ success: true, message: 'Message sent successfully!' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to send. Try calling directly.' });
  }
});

module.exports = router;
