require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();

// --- Middleware ---
app.use(cors());
app.use(express.json()); 
app.use(express.raw({ type: ['image/jpeg', 'image/png'], limit: '10mb' }));

// --- Database Connection ---
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected...');
  } catch (err) {
    console.error('MongoDB Connection Error:', err.message);
    process.exit(1);
  }
};
connectDB();

// --- API Routes ---
app.use('/api/waste', require('./routes/waste'));
app.use('/api/analyze', require('./routes/analyze'));
app.use('/api/auth', require('./routes/auth'));
app.use('/api/orders', require('./routes/orders')); // This line requires the orders.js file to exist
app.use('/api/rewards', require('./routes/rewards'));
app.use('/api/posts', require('./routes/posts'));
app.use('/api/events', require('./routes/events')); 
app.use('/api/chat', require('./routes/chat'));

// --- Start Server ---
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server is running on port ${PORT}`));
