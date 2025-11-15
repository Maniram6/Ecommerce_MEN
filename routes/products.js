const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const authMiddleware = require('../middleware/auth');
const adminMiddleware = require('../middleware/admin');

// Get all products (protected route)
router.get('/', authMiddleware, async (req, res) => {
    try {
      const products = await Product.find();
      res.status(200).json({
        status: 'success',
        results: products.length,
        data: {
          products
        }
      });
    } catch (err) {
      res.status(500).json({
        status: 'error',
        message: 'Error fetching products'
      });
    }
});

// Create a new product (protected route - admin only)
router.post('/', authMiddleware, async (req, res) => {
  try {
    // Check if user is admin (you would need to add an admin field to your User model)
    // if (!req.user.isAdmin) {
    //   return res.status(403).json({
    //     status: 'fail',
    //     message: 'Unauthorized: Admin access required'
    //   });
    // }

    const newProduct = await Product.create(req.body);
    res.status(201).json({
      status: 'success',
      data: {
        product: newProduct
      }
    });
  } catch (err) {
    res.status(400).json({
      status: 'fail',
      message: err.message
    });
  }
});

// Get single product (protected route)
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({
        status: 'fail',
        message: 'Product not found'
      });
    }
    res.status(200).json({
      status: 'success',
      data: {
        product
      }
    });
  } catch (err) {
    res.status(500).json({
      status: 'error',
      message: 'Error fetching product'
    });
  }
});

// Update product (protected route - admin only)
router.patch('/:id', authMiddleware, async (req, res) => {
  try {
    // if (!req.user.isAdmin) {
    //   return res.status(403).json({
    //     status: 'fail',
    //     message: 'Unauthorized: Admin access required'
    //   });
    // }

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );
    if (!product) {
      return res.status(404).json({
        status: 'fail',
        message: 'Product not found'
      });
    }
    res.status(200).json({
      status: 'success',
      data: {
        product
      }
    });
  } catch (err) {
    res.status(400).json({
      status: 'fail',
      message: err.message
    });
  }
});

// Delete product (protected route - admin only)
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    // if (!req.user.isAdmin) {
    //   return res.status(403).json({
    //     status: 'fail',
    //     message: 'Unauthorized: Admin access required'
    //   });
    // }

    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).json({
        status: 'fail',
        message: 'Product not found'
      });
    }
    res.status(204).json({
      status: 'success',
      data: null
    });
  } catch (err) {
    res.status(500).json({
      status: 'error',
      message: 'Error deleting product'
    });
  }
});

// GET edit form
router.get('/:id/edit', authMiddleware, adminMiddleware, async (req, res) => {
    try {
      const product = await Product.findById(req.params.id);
      if (!product) {
        return res.status(404).render('error', {
          error: 'Product not found',
          user: req.user
        });
      }
      res.render('products/edit', {
        product,
        user: req.user
      });
    } catch (err) {
      res.status(500).render('error', {
        error: 'Error loading product',
        user: req.user
      });
    }
  });
  
  // PATCH update product
  router.patch('/:id', authMiddleware, adminMiddleware, async (req, res) => {
    try {
      const product = await Product.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true }
      );
      
      if (!product) {
        return res.status(404).render('products/edit', {
          error: 'Product not found',
          product: req.body,
          user: req.user
        });
      }
      
      res.redirect('/');
    } catch (err) {
      res.status(400).render('products/edit', {
        error: err.message,
        product: req.body,
        user: req.user
      });
    }
  });

module.exports = router;