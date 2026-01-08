const express = require('express');
const router = express.Router();
const { getDB } = require('../config/db');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');
const { ObjectId } = require('mongodb');
const { serializeDocument } = require('../utils/serialize');

// Get all banners
router.get('/', async (req, res) => {
  try {
    const db = getDB();
    const banners = await db.collection('banners')
      .find({})
      .sort({ createdAt: -1 })
      .toArray();

    res.json(serializeDocument(banners));
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get single banner
router.get('/:id', async (req, res) => {
  try {
    const db = getDB();
    const banner = await db.collection('banners').findOne({
      _id: new ObjectId(req.params.id)
    });

    if (!banner) {
      return res.status(404).json({ message: 'Banner not found' });
    }

    res.json(serializeDocument(banner));
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create banner (Admin only)
router.post('/', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const db = getDB();
    const banner = {
      ...req.body,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const result = await db.collection('banners').insertOne(banner);
    res.status(201).json(serializeDocument({ ...banner, _id: result.insertedId }));
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update banner (Admin only)
router.put('/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const db = getDB();
    
    // Validate ObjectId
    if (!ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid banner ID format' });
    }

    const bannerId = new ObjectId(req.params.id);
    
    // Check if banner exists first
    const existingBanner = await db.collection('banners').findOne({ _id: bannerId });
    if (!existingBanner) {
      return res.status(404).json({ message: 'Banner not found' });
    }

    // Use updateOne for more reliable results
    const updateResult = await db.collection('banners').updateOne(
      { _id: bannerId },
      { $set: { ...req.body, updatedAt: new Date() } }
    );

    if (updateResult.matchedCount === 0) {
      return res.status(404).json({ message: 'Banner not found' });
    }

    // Fetch the updated banner
    const updatedBanner = await db.collection('banners').findOne({ _id: bannerId });
    res.json(serializeDocument(updatedBanner));
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete banner (Admin only)
router.delete('/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const db = getDB();
    const result = await db.collection('banners').deleteOne({
      _id: new ObjectId(req.params.id)
    });

    if (result.deletedCount === 0) {
      return res.status(404).json({ message: 'Banner not found' });
    }

    res.json({ message: 'Banner deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;

