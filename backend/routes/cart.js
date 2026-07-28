const express = require('express');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Cart data stored in memory (in production, use database)
const carts = {};

// Get cart
router.get('/', authMiddleware, (req, res) => {
  const userCart = carts[req.userId] || [];
  res.json(userCart);
});

// Add to cart
router.post('/add', authMiddleware, (req, res) => {
  const { product } = req.body;

  if (!carts[req.userId]) {
    carts[req.userId] = [];
  }

  const existingItem = carts[req.userId].find(item => item._id === product._id);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    carts[req.userId].push({ ...product, quantity: 1 });
  }

  res.json(carts[req.userId]);
});

// Remove from cart
router.post('/remove', authMiddleware, (req, res) => {
  const { productId } = req.body;

  if (carts[req.userId]) {
    carts[req.userId] = carts[req.userId].filter(item => item._id !== productId);
  }

  res.json(carts[req.userId] || []);
});

// Clear cart
router.post('/clear', authMiddleware, (req, res) => {
  carts[req.userId] = [];
  res.json([]);
});

module.exports = router;
