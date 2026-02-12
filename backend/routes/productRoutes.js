const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// 1. GET ALL PRODUCTS
// URL: http://localhost:5000/api/products
router.get('/', async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
});

// 2. GET SINGLE PRODUCT
// URL: http://localhost:5000/api/products/12345
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
});

// 3. CREATE PRODUCT (Only ONE definition allowed!)
// URL: http://localhost:5000/api/products
router.post('/', async (req, res) => {
  try {
    // 1. Get data
    const { title, category, price, condition, sellerContact, description, image, sellerId } = req.body;

    // 2. Validation
    if (!title || !category || !price || !sellerId) {
      return res.status(400).json({ message: "Missing required fields: title, price, category, or sellerId" });
    }

    // 3. Create Product
    const newProduct = new Product({
      title,
      category,
      price,
      condition,
      sellerContact,
      description,
      image,     
      sellerId   
    });

    const savedProduct = await newProduct.save();
    res.status(201).json(savedProduct);

  } catch (error) {
    console.error("Error in POST /api/products:", error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
});

module.exports = router;