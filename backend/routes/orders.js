const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const Order = require('../models/Order');

// @route   POST api/orders
// @desc    Create a new order
// @access  Private
router.post('/', authMiddleware, async (req, res) => {
  const { product, shippingAddress } = req.body;

  if (!product || !shippingAddress) {
      return res.status(400).json({ msg: 'Missing order data.' });
  }

  try {
    const newOrder = new Order({
      user: req.user.id,
      product,
      shippingAddress,
    });

    const order = await newOrder.save();
    res.json(order);
  } catch (err) {
    console.error("Order creation error:", err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
