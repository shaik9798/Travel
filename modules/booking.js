const { DataTypes } = require('sequelize');
const sequelize = require('../server');
const { User } = require('./user');
const { Agency } = require('./agency');

const Booking = sequelize.define('Booking', {
  id: {
    type: DataTypes.STRING,
    primaryKey: true,
    defaultValue: require('uuid').v4
  },
  travelId: DataTypes.STRING,
  seats: DataTypes.INTEGER
});

Booking.belongsTo(User, { foreignKey: 'userId' });
Booking.belongsTo(Agency, { foreignKey: 'agencyId' });

module.exports = { Booking };