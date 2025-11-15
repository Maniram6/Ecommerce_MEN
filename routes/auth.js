const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

router.get('/login', (req, res) => {
  res.render('login', { 
    error: null,
    user: null // Add this line
  });
});

router.post('/login', authController.login);

router.get('/register', (req, res) => {
  res.render('register', { 
    error: null,
    user: null // Add this line
  });
});

router.post('/register', authController.register);

router.get('/logout', authController.logout);

module.exports = router;