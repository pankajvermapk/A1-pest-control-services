const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors({ origin: process.env.CLIENT_URL || '*' }));
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/bookings', require('./routes/bookings'));
app.use('/api/services', require('./routes/services'));
app.use('/api/reviews', require('./routes/reviews'));
app.use('/api/contact', require('./routes/contact'));
app.use('/api/gallery', require('./routes/gallery'));

// Health check
app.get('/', (req, res) => res.json({ message: 'A1 Pest Control API running 🐛' }));

if (!process.env.MONGO_URI) {
  console.error('Missing MONGO_URI. Create backend/.env from .env.example and add your MongoDB connection string.');
  process.exit(1);
}

const connectDB = () => mongoose.connection.readyState
  ? Promise.resolve()
  : mongoose.connect(process.env.MONGO_URI);

if (require.main === module) {
  // Connect DB + Start server
  connectDB()
  .then(() => {
    console.log('MongoDB Connected ✅');
    app.listen(process.env.PORT || 5000, () =>
      console.log(`Server running on port ${process.env.PORT || 5000}`)
    );
  })
  .catch((err) => console.error('DB Error:', err));
} else {
  connectDB().catch((err) => console.error('DB Error:', err));
}

module.exports = app;
