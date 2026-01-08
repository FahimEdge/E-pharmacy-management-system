const express = require('express');
const router = express.Router();
const { getDB } = require('../config/db');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');
const { ObjectId } = require('mongodb');
const { serializeDocument } = require('../utils/serialize');

// Get dashboard stats
router.get('/dashboard', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const db = getDB();

    // Count users - check if role exists and is 'user', or if role doesn't exist (legacy users)
    const totalUsers = await db.collection('users').countDocuments({
      $or: [
        { role: 'user' },
        { role: { $exists: false } }
      ]
    });
    
    const totalProducts = await db.collection('products').countDocuments();
    
    const orders = await db.collection('orders').find({}).toArray();
    const totalSales = orders.reduce((sum, order) => sum + (order.totalAmount || 0), 0);

    // Low stock products (threshold: 10)
    const lowStockProducts = await db.collection('products')
      .find({ stock: { $lt: 10 } })
      .toArray();

    res.json({
      totalUsers,
      totalProducts,
      totalSales,
      totalOrders: orders.length,
      lowStockProducts: serializeDocument(lowStockProducts)
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get all users
router.get('/users', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const db = getDB();
    const users = await db.collection('users')
      .find({ role: { $ne: 'admin' } })
      .sort({ createdAt: -1 })
      .toArray();

    // Remove password from response and ensure _id is string
    const usersWithoutPassword = users.map(user => {
      const { password, ...userData } = user;
      return {
        ...userData,
        _id: user._id.toString()
      };
    });

    res.json(usersWithoutPassword);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update user
router.put('/users/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const db = getDB();
    const { name, email, phone, role } = req.body;

    // Validate ObjectId
    if (!ObjectId.isValid(req.params.id)) {
      console.error('Invalid ObjectId format:', req.params.id);
      return res.status(400).json({ message: 'Invalid user ID format' });
    }

    const updateData = {
      updatedAt: new Date()
    };

    if (name) updateData.name = name;
    if (email) updateData.email = email;
    if (phone !== undefined) updateData.phone = phone;
    if (role) updateData.role = role;

    const userId = new ObjectId(req.params.id);
    console.log('Updating user with ID:', userId.toString()); // Debug log

    // Check if user exists first
    const existingUser = await db.collection('users').findOne({ _id: userId });
    if (!existingUser) {
      console.error('User not found with ID:', userId.toString());
      return res.status(404).json({ message: 'User not found' });
    }

    // Use updateOne for more reliable results
    const updateResult = await db.collection('users').updateOne(
      { _id: userId },
      { $set: updateData }
    );

    if (updateResult.matchedCount === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Fetch the updated user
    const updatedUser = await db.collection('users').findOne({ _id: userId });
    
    // Remove password from response
    const { password, ...userWithoutPassword } = updatedUser;

    res.json(serializeDocument(userWithoutPassword));
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete user
router.delete('/users/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const db = getDB();
    
    // Validate ObjectId
    if (!ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid user ID format' });
    }

    const user = await db.collection('users').findOne({ _id: new ObjectId(req.params.id) });

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (user.role === 'admin') {
      return res.status(403).json({ message: 'Cannot delete admin user' });
    }

    await db.collection('users').deleteOne({ _id: new ObjectId(req.params.id) });

    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;

