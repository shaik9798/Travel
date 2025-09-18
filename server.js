require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const { Sequelize } = require('sequelize');

const app = express();

// Connect to RDS MySQL using Sequelize
const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: 'mysql',  // For MySQL RDS
    logging: console.log,  // Optional: Log SQL queries for debugging
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000
    }
  }
);

// Test connection
sequelize.authenticate()
  .then(() => console.log('Connected to RDS MySQL'))
  .catch(err => console.error('RDS connection error:', err));

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public')); // Serve static files from 'public' directory

// Routes (updated to use Sequelize models)
app.use('/api/agency', require('./routes/agency'));
app.use('/api/user', require('./routes/user'));
app.use('/api/booking', require('./routes/booking'));

// Start Server
const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`Server is running on port ${port}`));


// Sync models (creates tables in RDS MySQL)
sequelize.sync({ force: false })  // force: true drops tables (use for testing)
  .then(() => console.log('Database synced'))
  .catch(err => console.error('Sync error:', err));