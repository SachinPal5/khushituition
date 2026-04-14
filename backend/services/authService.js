oconst User = require('../models/User');
const jwt = require('jsonwebtoken');
const Student = require('../models/Student');
const { Op } = require('sequelize');

exports.loginUser = async (identifier, password) => {
  const user = await User.findOne({
    where: {
      [Op.or]: [
        { phone: identifier },
        { email: identifier }
      ]
    }
  });

  if (!user || !(await user.comparePassword(password))) {
    const error = new Error('Invalid credentials');
    error.status = 401;
    throw error;
  }

  if (!user.isActive) {
    const error = new Error('Account deactivated');
    error.status = 403;
    throw error;
  }

  return {
    id: user.id,
    name: user.name,
    phone: user.phone,
    email: user.email,
    role: user.role,
    studentId: user.studentId,
    isActive: user.isActive
  };
};

exports.registerAdmin = async (name, email, password) => {
  const existingAdmin = await User.findOne({ where: { role: 'admin' } });
  if (existingAdmin) {
    const error = new Error('Admin already exists');
    error.status = 400;
    throw error;
  }

  const user = await User.create({
    name,
    email,
    passwordHash: password,
    role: 'admin'
  });

  return {
    id: user.id,
    name,
    email,
    role: 'admin'
  };
};

exports.generateToken = (userId) => {
  return jwt.sign(
    { userId },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
};

