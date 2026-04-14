// Public/student/admin tiered access
const Material = require('../models/Material');

// Simplified - full filters/tier logic later
exports.getMaterials = async (req, res) => {
  try {
    let query = {};
    const role = req.user ? req.user.role : null;
    
    if (!req.user) {
      query.isPublic = true;
    } else if (role === 'student') {
      query.$or = [{ isPublic: true }, { std: req.user.studentId.std }];
    }
    // admin: all
    
    const materials = await Material.find(query);
    res.json(materials);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// CRUD admin only...

