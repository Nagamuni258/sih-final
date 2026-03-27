const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Package = sequelize.define('Package', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  title: {
    type: DataTypes.STRING(200),
    allowNull: false
  },
  category: {
    type: DataTypes.ENUM('monastery-tour', 'himalayan-adventure', 'cultural-immersion', 'adventure-trekking', 'photography-tours', 'wellness-retreats'),
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  highlights: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  features: {
    // Stored as JSON array: [{icon, title, description}]
    type: DataTypes.JSON,
    allowNull: true
  },
  images: {
    // Stored as JSON array of image URLs
    type: DataTypes.JSON,
    allowNull: true
  },
  price: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: true
  },
  duration: {
    type: DataTypes.STRING(100),
    allowNull: true
  },
  bestSeason: {
    type: DataTypes.STRING(200),
    allowNull: true
  },
  difficulty: {
    type: DataTypes.ENUM('easy', 'moderate', 'challenging', 'expert'),
    allowNull: true
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  }
}, {
  tableName: 'packages',
  timestamps: true
});

module.exports = Package;
