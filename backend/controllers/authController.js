oller lconst authService = require('../services/authService');
const jwt = require('jsonwebtoken');

exports.login = async (req, res) => {
  try {
    const { phone, email, password } = req.body;
    const identifier = phone || email;

    const userData = await authService.loginUser(identifier, password);
    const token = authService.generateToken(userData.id);

    res.json({
      token,
      user: userData
    });
  } catch (error) {
    res.status(error.status || 500).json({ error: error.message });
  }
};
exports.login = async (req, res) => {
  try {
    const { phone, email, password } = req.body;
    const identifier = phone || email;

    const user = await User.findOne({
      where: {
        [Op.or]: [
          { phone: identifier },
          { email: identifier }
        ]
      }
    });

    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    if (!user.isActive) {
      return res.status(403).json({ error: 'Account deactivated' });
    }

    const token = jwt.sign(
      { userId: user.id },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );

    res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        phone: user.phone,
        email: user.email,
        role: user.role,
        studentId: user.studentId,
        isActive: user.isActive
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const userData = await authService.registerAdmin(name, email, password);
    const token = authService.generateToken(userData.id);

    res.status(201).json({
      token,
      user: userData
    });
  } catch (error) {
    res.status(error.status || 500).json({ error: error.message });
  }
};

exports.me = async (req, res) => {
  res.json(req.user);
};

