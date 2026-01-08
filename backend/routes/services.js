const express = require('express');
const router = express.Router();
const { getDB } = require('../config/db');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');
const { ObjectId } = require('mongodb');
const { serializeDocument } = require('../utils/serialize');

// Get all services
router.get('/', async (req, res) => {
  try {
    const db = getDB();
    const services = await db.collection('services')
      .find({})
      .sort({ createdAt: -1 })
      .toArray();

    res.json(serializeDocument(services));
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get single service
router.get('/:id', async (req, res) => {
  try {
    const db = getDB();
    const service = await db.collection('services').findOne({
      _id: new ObjectId(req.params.id)
    });

    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }

    res.json(serializeDocument(service));
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create service (Admin only)
router.post('/', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const db = getDB();
    const service = {
      ...req.body,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const result = await db.collection('services').insertOne(service);
    res.status(201).json(serializeDocument({ ...service, _id: result.insertedId }));
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update service (Admin only)
router.put('/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const db = getDB();
    const service = await db.collection('services').findOneAndUpdate(
      { _id: new ObjectId(req.params.id) },
      { $set: { ...req.body, updatedAt: new Date() } },
      { returnDocument: 'after' }
    );

    if (!service.value) {
      return res.status(404).json({ message: 'Service not found' });
    }

    res.json(serializeDocument(service.value));
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete service (Admin only)
router.delete('/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const db = getDB();
    const result = await db.collection('services').deleteOne({
      _id: new ObjectId(req.params.id)
    });

    if (result.deletedCount === 0) {
      return res.status(404).json({ message: 'Service not found' });
    }

    res.json({ message: 'Service deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;

