const adminMiddleware = (req, res, next) => {
    // Check if user is authenticated and is admin
    if (!req.user || !req.user.isAdmin) {
      return res.status(403).json({
        status: 'fail',
        message: 'Unauthorized: Admin access required'
      });
      // Or for views:
      // return res.status(403).render('error', { 
      //   error: 'Admin access required',
      //   user: req.user 
      // });
    }
    next();
  };
  
  module.exports = adminMiddleware;