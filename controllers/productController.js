const Product = require('../models/Product');

exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.render('home', { products, user: req.user });
  } catch (err) {
    res.status(500).render('home', { error: 'Error fetching products' });
  }
};