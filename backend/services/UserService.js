const User = require('../models/User');
const { Op } = require('sequelize');

exports.findByIdentifier = async (identifier) => {
  return User.findOne({
    where: {
      [Op.or]: [
        { phone: identifier },
        { email: identifier }
      ]
    }
  });
};

exports.createAdmin = async (name, email, passwordHash) => {
  return User.create({
    name,
    email,
    passwordHash,
    role: 'admin'
  });
};

exports.checkExistingAdmin = async () => {
  return User.findOne({ where: { role: 'admin' } });
};

exports.findAdmin = async () => {
  return User.findOne({ where: { role: 'admin' } });
};

