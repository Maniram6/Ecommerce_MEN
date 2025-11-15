const { verifyToken } = require('../config/jwt');
const User = require('../models/User');

const authMiddleware = async (req, res, next) => {
  const token = req.cookies.token || req.headers['x-access-token'] || req.session.token;
  

  if (!token) {
    return res.status(401).render('login', { error: 'Please log in to access this page' });
  }

  try {
    const decoded = verifyToken(token);
    const user = await User.findById(decoded.id);
    
    if (!user) {
      return res.status(401).render('login', { error: 'User not found' });
    }

    req.user = user;
    res.locals.user = user; // Make available to views
    next();
  } catch (err) {
    return res.status(401).render('login', { error: 'Session expired. Please log in again' });
  }
};

module.exports = authMiddleware;