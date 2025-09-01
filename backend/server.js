const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();
const app = express();

// ✅ CORS configuration
app.use(cors({
  origin: [
    'http://localhost:3000',         // Local dev
    'http://81.10.88.159:3000',      // Access via IP (optional)
    'https://gcars.duckdns.org'      // Production domain with HTTPS
  ],
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'x-auth-token']
}));

// ✅ JSON parsing
app.use(express.json());

// ✅ Static files (images)
app.use('/images', express.static(path.join(__dirname, 'public/images')));

// ✅ API Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/cars', require('./routes/cars'));
app.use('/api/bookings', require('./routes/bookings'));

// ✅ MongoDB connection
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  serverSelectionTimeoutMS: 5000 // Timeout after 5s
})
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

// ✅ Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ msg: 'Something went wrong on the server' });
});

// ✅ 404 handler
app.use((req, res) => {
  res.status(404).json({ msg: 'Route not found' });
});

// ✅ Server listen
const PORT = process.env.PORT || 5000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Server running on http://0.0.0.0:${PORT}`);
});

