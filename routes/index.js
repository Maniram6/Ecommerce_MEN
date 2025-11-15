const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const productController = require('../controllers/productController');
const Product = require('../models/Product');

router.get('/', authMiddleware, (req, res) => {
  // Get products and pass the user to the view
  Product.find()
    .then(products => {
      res.render('home', { 
        products,
        user: req.user // Make sure this is passed
      });
    })
    .catch(err => {
      res.status(500).render('home', { 
        error: 'Error fetching products',
        user: req.user
      });
    });
});

module.exports = router;