const studentOrAdmin = (req, res, next) => {
  if (!['student', 'admin'].includes(req.user.role)) {
    return res.status(403).json({ error: 'Student or Admin access only' });
  }
  next();
};

module.exports = studentOrAdmin;

