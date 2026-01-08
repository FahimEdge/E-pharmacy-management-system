const express = require('express');
const router = express.Router();
const { getDB } = require('../config/db');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');
const { ObjectId } = require('mongodb');
const { serializeDocument } = require('../utils/serialize');

// Get all categories
router.get('/', async (req, res) => {
  try {
    const db = getDB();
    const categories = await db.collection('categories')
      .find({})
      .sort({ name: 1 })
      .toArray();

    res.json(serializeDocument(categories));
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get single category
router.get('/:id', async (req, res) => {
  try {
    const db = getDB();
    const category = await db.collection('categories').findOne({
      _id: new ObjectId(req.params.id)
    });

    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }

    res.json(serializeDocument(category));
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create category (Admin only)
router.post('/', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const db = getDB();
    const category = {
      ...req.body,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const result = await db.collection('categories').insertOne(category);
    res.status(201).json(serializeDocument({ ...category, _id: result.insertedId }));
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update category (Admin only)
router.put('/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const db = getDB();
    
    // Validate ObjectId
    if (!ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid category ID format' });
    }

    const categoryId = new ObjectId(req.params.id);
    
    // Check if category exists first
    const existingCategory = await db.collection('categories').findOne({ _id: categoryId });
    if (!existingCategory) {
      return res.status(404).json({ message: 'Category not found' });
    }

    // Use updateOne for more reliable results
    const updateResult = await db.collection('categories').updateOne(
      { _id: categoryId },
      { $set: { ...req.body, updatedAt: new Date() } }
    );

    if (updateResult.matchedCount === 0) {
      return res.status(404).json({ message: 'Category not found' });
    }

    // Fetch the updated category
    const updatedCategory = await db.collection('categories').findOne({ _id: categoryId });
    res.json(serializeDocument(updatedCategory));
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete category (Admin only)
router.delete('/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const db = getDB();
    const result = await db.collection('categories').deleteOne({
      _id: new ObjectId(req.params.id)
    });

    if (result.deletedCount === 0) {
      return res.status(404).json({ message: 'Category not found' });
    }

    res.json({ message: 'Category deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;

