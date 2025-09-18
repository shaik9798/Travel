const { DataTypes } = require('sequelize');
const sequelize = require('../server');  // Import from server.js

const Travel = sequelize.define('Travel', {
  id: {
    type: DataTypes.STRING,
    primaryKey: true
  },
  destination: DataTypes.STRING,
  date: DataTypes.DATE,
  seats: DataTypes.INTEGER,
  price: DataTypes.INTEGER
});

const Agency = sequelize.define('Agency', {
  id: {
    type: DataTypes.STRING,
    primaryKey: true,
    defaultValue: require('uuid').v4
  },
  name: DataTypes.STRING,
  email: {
    type: DataTypes.STRING,
    unique: true
  },
  password: DataTypes.STRING,
  address: DataTypes.STRING
});

Agency.hasMany(Travel, { foreignKey: 'agencyId' });
Travel.belongsTo(Agency, { foreignKey: 'agencyId' });

module.exports = { Agency, Travel };