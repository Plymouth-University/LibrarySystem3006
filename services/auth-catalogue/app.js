const express = require('express');
const mongoose = require('mongoose');
const authRoutes = require('./routes/authRoutes');

const app = express();
app.use(express.json());

// Health check confirms the service is up and can reach the database
app.get('/health', (req, res) => {
  const dbUp = mongoose.connection.readyState === 1;
  res.status(dbUp ? 200 : 503).json({ service: 'auth-catalogue', db: dbUp ? 'up' : 'down' });
});

app.use('/api/auth', authRoutes);

module.exports = app;
