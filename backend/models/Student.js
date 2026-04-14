const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Student = sequelize.define('Student', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  phone: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  parentName: DataTypes.STRING,
  parentPhone: DataTypes.STRING,
  std: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: { min: 1, max: 12 }
  },
  stream: {
    type: DataTypes.ENUM('Science', 'Commerce', 'Arts', 'General'),
    allowNull: false
  },
  board: {
    type: DataTypes.ENUM('CBSE', 'ICSE', 'GSEB'),
    allowNull: false
  },
  medium: {
    type: DataTypes.ENUM('English', 'Gujarati', 'Hindi')
  },
  subjects: {
    type: DataTypes.JSON
  },
  monthlyFees: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  admissionDate: {
    type: DataTypes.DATE,
    allowNull: false
  },
  photo: DataTypes.STRING,
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  }
}, {
  timestamps: true,
  tableName: 'students'
});

module.exports = Student;

