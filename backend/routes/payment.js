const express = require('express');
const router = express.Router();
const { authMiddleware } = require('../middleware/auth');

// Process payment (Demo)
router.post('/process', authMiddleware, async (req, res) => {
  try {
    const { paymentMethod, amount, orderId } = req.body;

    // Demo payment processing
    if (paymentMethod === 'cod') {
      // Cash on Delivery - always successful
      res.json({
        success: true,
        message: 'Order placed successfully. Payment will be collected on delivery.',
        paymentId: `PAY-${Date.now()}`,
        orderId
      });
    } else if (paymentMethod === 'online') {
      // Online payment - demo success
      res.json({
        success: true,
        message: 'Payment processed successfully',
        paymentId: `PAY-${Date.now()}`,
        orderId
      });
    } else {
      res.status(400).json({ message: 'Invalid payment method' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;

