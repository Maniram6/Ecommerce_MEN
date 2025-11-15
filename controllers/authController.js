const User = require('../models/User');
const { generateToken } = require('../config/jwt');

const mongoose = require('mongoose');

exports.register = async (req, res) => {
  // try {
    
  // } catch (err) {
  //   res.render('register', { error: 'Error creating account' });
  // }
  const { name, email, password } = req.body;

  
  // Connect first
  mongoose.connect('mongodb://localhost:27017/ecommerce')
  .then(async () => {
    // Then query
    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.render('register', { error: 'Email already in use' });
    }

    // Create new user
    const newUser = await User.create({ name, email, password });
  })
  .catch(err => console.error('Connection error:', err));

    

    // Generate JWT
    const token = generateToken(newUser._id);

    // Set cookie and session
    res.cookie('token', token, {
      expires: new Date(Date.now() + 10 * 60 * 1000), // 10 minutes
      httpOnly: true,
    });
    req.session.token = token;

    res.redirect('/');
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check if user exists
    const user = await User.findOne({ email }).select('+password');
    if (!user || !(await user.correctPassword(password, user.password))) {
      return res.render('login', { error: 'Incorrect email or password' });
    }

    // Generate JWT
    const token = generateToken(user._id);

    // Set cookie and session
    res.cookie('token', token, {
      expires: new Date(Date.now() + 10 * 60 * 1000), // 10 minutes
      httpOnly: true,
    });
    req.session.token = token;

    res.redirect('/');
  } catch (err) {
    res.render('login', { error: 'Error logging in' });
  }
};

exports.logout = (req, res) => {
  res.cookie('token', '', { expires: new Date(0) });
  req.session.destroy();
  res.redirect('/login');
};