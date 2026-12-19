// Express handles HTTP routing, Mongoose is the MongoDB client
const express = require('express');
const mongoose = require('mongoose');

const app = express();
// Parse incoming JSON request bodies into req.body
app.use(express.json());

// Health check endpoint to verify service status
app.get('/health', (req, res) => {
  const dbUp = mongoose.connection.readyState === 1;
  res.status(dbUp ? 200 : 503).json({ service: 'auth-catalogue', db: dbUp ? 'up' : 'down' });
});

const PORT = process.env.PORT || 4000;
const MONGO_URL = process.env.MONGO_URL || 'mongodb://localhost:27017/library_auth';

// Connect to MongoDB and start the server
mongoose.connect(MONGO_URL)
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error('MongoDB connection error:', err.message));

app.listen(PORT, () => console.log(`auth-catalogue listening on ${PORT}`));