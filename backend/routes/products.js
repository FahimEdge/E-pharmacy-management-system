const express = require('express');
const router = express.Router();
const { getDB } = require('../config/db');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');
const { ObjectId } = require('mongodb');
const { serializeDocument } = require('../utils/serialize');

// Get all products with filters
router.get('/', async (req, res) => {
  try {
    const db = getDB();
    const {
      category,
      minPrice,
      maxPrice,
      inStock,
      featured,
      search,
      page = 1,
      limit = 9,
      sort = 'newest'
    } = req.query;

    let query = {};

    if (category && category !== 'all') {
      query.category = category;
    }

    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = parseFloat(minPrice);
      if (maxPrice) query.price.$lte = parseFloat(maxPrice);
    }

    if (inStock === 'true') {
      query.stock = { $gt: 0 };
    } else if (inStock === 'false') {
      query.stock = { $lte: 0 };
    }

    if (featured === 'true') {
      query.featured = true;
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { category: { $regex: search, $options: 'i' } }
      ];
    }

    let sortOption = {};
    switch (sort) {
      case 'price-low':
        sortOption = { price: 1 };
        break;
      case 'price-high':
        sortOption = { price: -1 };
        break;
      case 'name':
        sortOption = { name: 1 };
        break;
      default:
        sortOption = { createdAt: -1 };
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const products = await db.collection('products')
      .find(query)
      .sort(sortOption)
      .skip(skip)
      .limit(parseInt(limit))
      .toArray();

    const total = await db.collection('products').countDocuments(query);

    res.json({
      products: serializeDocument(products),
      totalPages: Math.ceil(total / parseInt(limit)),
      currentPage: parseInt(page),
      total
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get single product
router.get('/:id', async (req, res) => {
  try {
    const db = getDB();
    // Express already decodes URL parameters, so we use req.params.id directly
    // Only decode if it looks encoded (contains %)
    const rawId = req.params.id.includes('%') ? decodeURIComponent(req.params.id) : req.params.id;
    console.log('GET product - Backend received ID:', rawId, 'Length:', rawId.length);
    
    if (!ObjectId.isValid(rawId)) {
      return res.status(400).json({ message: 'Invalid product ID format' });
    }
    
    const productId = new ObjectId(rawId);
    const product = await db.collection('products').findOne({
      _id: productId
    });

    if (!product) {
      console.log('GET: Product not found, checking all products...');
      const allProducts = await db.collection('products').find({}).limit(5).toArray();
      console.log('GET: Sample product IDs:', allProducts.map(p => p._id.toString()));
      return res.status(404).json({ message: 'Product not found' });
    }

    console.log('GET: Product found, _id:', product._id.toString(), 'Type:', product._id.constructor.name);
    res.json(serializeDocument(product));
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get product by slug
router.get('/slug/:slug', async (req, res) => {
  try {
    const db = getDB();
    const product = await db.collection('products').findOne({
      slug: req.params.slug
    });

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json(serializeDocument(product));
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create product (Admin only)
router.post('/', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const db = getDB();
    const product = {
      ...req.body,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const result = await db.collection('products').insertOne(product);
    res.status(201).json(serializeDocument({ ...product, _id: result.insertedId }));
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update product (Admin only)
router.put('/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const db = getDB();
    
    // Express already decodes URL parameters, so we use req.params.id directly
    // Only decode if it looks encoded (contains %)
    const rawId = req.params.id.includes('%') ? decodeURIComponent(req.params.id) : req.params.id;
    console.log('PUT - Backend received ID:', rawId, 'Length:', rawId.length, 'Original params.id:', req.params.id);
    
    // Validate ObjectId
    if (!ObjectId.isValid(rawId)) {
      console.error('Invalid ObjectId format:', rawId, 'Length:', rawId.length);
      return res.status(400).json({ message: 'Invalid product ID format' });
    }

    const productId = new ObjectId(rawId);
    console.log('Updating product with ObjectId:', productId.toString(), 'Length:', rawId.length);
    console.log('ObjectId instance:', productId);
    console.log('ObjectId type:', typeof productId);

    // First, try to find the product to verify it exists
    const existingProduct = await db.collection('products').findOne({ _id: productId });
    console.log('Existing product found:', existingProduct ? 'YES' : 'NO');
    if (existingProduct) {
      console.log('Existing product _id:', existingProduct._id.toString(), 'Type:', existingProduct._id.constructor.name);
      console.log('Query ObjectId matches existing _id:', existingProduct._id.equals(productId));
    } else {
      // Try finding by string comparison
      const productByString = await db.collection('products').findOne({ _id: rawId });
      console.log('Product found by string ID:', productByString ? 'YES' : 'NO');
      
      // List all products to see what we have
      const allProducts = await db.collection('products').find({}).limit(10).toArray();
      console.log('All products in DB:');
      allProducts.forEach(p => {
        console.log(`  - ID: ${p._id.toString()}, Type: ${p._id.constructor.name}, Name: ${p.name || 'N/A'}`);
        console.log(`    Matches query ID: ${p._id.equals(productId)}, String match: ${p._id.toString() === rawId}`);
      });
    }

    // If existingProduct was found, proceed with update
    if (!existingProduct) {
      console.error('Cannot update: Product not found with ID:', productId.toString());
      const allProducts = await db.collection('products').find({}).limit(5).toArray();
      console.log('Sample product IDs in DB:', allProducts.map(p => ({ id: p._id.toString(), length: p._id.toString().length })));
      
      return res.status(404).json({ 
        message: 'Product not found',
        receivedId: rawId,
        receivedIdLength: rawId.length,
        isValidObjectId: ObjectId.isValid(rawId),
        sampleIds: allProducts.slice(0, 3).map(p => p._id.toString()),
        existingProductFound: 'no'
      });
    }

    // Now perform the update - we know the product exists
    console.log('Product exists, proceeding with update...');
    
    // Use updateOne instead of findOneAndUpdate for more reliable results
    const updateResult = await db.collection('products').updateOne(
      { _id: productId },
      { $set: { ...req.body, updatedAt: new Date() } }
    );

    console.log('Update result:', {
      matchedCount: updateResult.matchedCount,
      modifiedCount: updateResult.modifiedCount,
      acknowledged: updateResult.acknowledged
    });

    if (updateResult.matchedCount === 0) {
      console.error('ERROR: updateOne matched 0 documents even though product exists!');
      return res.status(500).json({ 
        message: 'Update failed - product exists but update matched 0 documents',
        productId: productId.toString()
      });
    }

    // Fetch the updated product
    const updatedProduct = await db.collection('products').findOne({ _id: productId });
    
    if (!updatedProduct) {
      console.error('ERROR: Product not found after update!');
      return res.status(500).json({ 
        message: 'Update succeeded but product not found after update',
        productId: productId.toString()
      });
    }

    console.log('Update successful, returning updated product');
    res.json(serializeDocument(updatedProduct));
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete product (Admin only)
router.delete('/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const db = getDB();
    const result = await db.collection('products').deleteOne({
      _id: new ObjectId(req.params.id)
    });

    if (result.deletedCount === 0) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;

