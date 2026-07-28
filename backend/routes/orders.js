const express = require('express');
const Order = require('../models/Order');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Get all user orders
router.get('/', authMiddleware, async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.userId });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get single order
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const order = await Order.findOne({ orderId: req.params.id, userId: req.userId });
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Create order
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { items, total, shippingAddress, phoneNumber } = req.body;

    const order = new Order({
      userId: req.userId,
      items,
      total,
      shippingAddress,
      phoneNumber,
      status: 'Confirmed',
      currentLocation: 'Order Processing Center'
    });

    await order.save();
    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Send WhatsApp notification to owner
router.post('/notify-owner', async (req, res) => {
  try {
    const { orderId, customer, phone, total } = req.body;

    // WhatsApp message template
    const message = `🎉 New Order Alert!\n\nOrder ID: ${orderId}\nCustomer: ${customer}\nPhone: ${phone}\nTotal: ₹${total.toLocaleString()}\n\nCheck dashboard for details.`;

    // Send via WhatsApp (using Twilio or custom webhook)
    // For now, just log it - you need to configure Twilio
    console.log('WhatsApp notification:', message);

    // Send to owner's WhatsApp via Twilio
    // const twilio = require('twilio')(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
    // await twilio.messages.create({
    //   from: 'whatsapp:' + process.env.TWILIO_PHONE,
    //   to: 'whatsapp:' + process.env.OWNER_PHONE,
    //   body: message
    // });

    res.json({ message: 'Notification sent to owner' });
  } catch (error) {
    console.error('Error sending notification:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update order status
router.patch('/:id/status', async (req, res) => {
  try {
    const { status, currentLocation } = req.body;
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status, currentLocation, updatedAt: Date.now() },
      { new: true }
    );
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
