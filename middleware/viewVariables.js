// middleware/viewVariables.js
module.exports = function(req, res, next) {
    // Make user available to all views
    res.locals.user = req.user || null;
    next();
  };