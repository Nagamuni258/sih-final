const sequelize = require('../config/database');
const User = require('./User');
const Package = require('./Package');
const Accommodation = require('./Accommodation');
const Booking = require('./Booking');
const Contact = require('./Contact');

// ── Associations ──

// User has many Bookings
User.hasMany(Booking, { foreignKey: 'userId', as: 'bookings' });
Booking.belongsTo(User, { foreignKey: 'userId', as: 'user' });

// Package has many Bookings
Package.hasMany(Booking, { foreignKey: 'packageId', as: 'bookings' });
Booking.belongsTo(Package, { foreignKey: 'packageId', as: 'package' });

// Accommodation has many Bookings
Accommodation.hasMany(Booking, { foreignKey: 'accommodationId', as: 'bookings' });
Booking.belongsTo(Accommodation, { foreignKey: 'accommodationId', as: 'accommodation' });

module.exports = {
  sequelize,
  User,
  Package,
  Accommodation,
  Booking,
  Contact
};
