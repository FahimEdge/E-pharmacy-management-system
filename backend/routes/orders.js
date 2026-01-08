const express = require('express');
const router = express.Router();
const { getDB } = require('../config/db');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');
const { ObjectId } = require('mongodb');
const { serializeDocument } = require('../utils/serialize');

// Get all orders (Admin) or user's orders
router.get('/', authMiddleware, async (req, res) => {
  try {
    const db = getDB();
    let query = {};

    if (req.user.role !== 'admin') {
      query.userId = req.user._id.toString();
    }

    const orders = await db.collection('orders')
      .find(query)
      .sort({ createdAt: -1 })
      .toArray();

    res.json(serializeDocument(orders));
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get single order
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const db = getDB();
    const order = await db.collection('orders').findOne({
      _id: new ObjectId(req.params.id)
    });

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    // Check if user owns the order or is admin
    if (req.user.role !== 'admin' && order.userId !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access denied' });
    }

    res.json(serializeDocument(order));
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create order
router.post('/', authMiddleware, async (req, res) => {
  try {
    const db = getDB();
    const { items, deliveryInfo, paymentMethod, totalAmount } = req.body;

    // Update product stock
    for (const item of items) {
      await db.collection('products').updateOne(
        { _id: new ObjectId(item.productId) },
        { $inc: { stock: -item.quantity } }
      );
    }

    const order = {
      userId: req.user._id.toString(),
      items,
      deliveryInfo,
      paymentMethod,
      totalAmount,
      subtotal: req.body.subtotal || totalAmount,
      deliveryCharge: req.body.deliveryCharge || 0,
      status: 'pending',
      orderNumber: `ORD-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const result = await db.collection('orders').insertOne(order);
    res.status(201).json(serializeDocument({ ...order, _id: result.insertedId }));
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Cancel order (User only, only for pending orders)
router.post('/:id/cancel', authMiddleware, async (req, res) => {
  try {
    const db = getDB();
    const { cancellationNote } = req.body;

    // Validate ObjectId
    if (!ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid order ID format' });
    }

    const orderId = new ObjectId(req.params.id);
    
    // Check if order exists
    const existingOrder = await db.collection('orders').findOne({ _id: orderId });
    if (!existingOrder) {
      return res.status(404).json({ message: 'Order not found' });
    }

    // Check if user owns the order
    if (existingOrder.userId !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access denied' });
    }

    // Check if order can be cancelled (only pending orders)
    if (existingOrder.status !== 'pending') {
      return res.status(400).json({ 
        message: 'Order cannot be cancelled. Only pending orders can be cancelled.' 
      });
    }

    // Restore product stock
    for (const item of existingOrder.items || []) {
      await db.collection('products').updateOne(
        { _id: new ObjectId(item.productId) },
        { $inc: { stock: item.quantity } }
      );
    }

    // Update order status to cancelled
    const updateResult = await db.collection('orders').updateOne(
      { _id: orderId },
      { 
        $set: { 
          status: 'cancelled',
          cancellationNote: cancellationNote || '',
          cancelledAt: new Date(),
          updatedAt: new Date() 
        } 
      }
    );

    if (updateResult.matchedCount === 0) {
      return res.status(404).json({ message: 'Order not found' });
    }

    // Fetch the updated order
    const updatedOrder = await db.collection('orders').findOne({ _id: orderId });
    res.json(serializeDocument(updatedOrder));
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update order status (Admin only)
router.put('/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const db = getDB();
    const { status } = req.body;

    // Validate ObjectId
    if (!ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid order ID format' });
    }

    const orderId = new ObjectId(req.params.id);
    
    // Check if order exists first
    const existingOrder = await db.collection('orders').findOne({ _id: orderId });
    if (!existingOrder) {
      return res.status(404).json({ message: 'Order not found' });
    }

    // Use updateOne for more reliable results
    const updateResult = await db.collection('orders').updateOne(
      { _id: orderId },
      { $set: { status, updatedAt: new Date() } }
    );

    if (updateResult.matchedCount === 0) {
      return res.status(404).json({ message: 'Order not found' });
    }

    // Fetch the updated order
    const updatedOrder = await db.collection('orders').findOne({ _id: orderId });
    res.json(serializeDocument(updatedOrder));
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;

