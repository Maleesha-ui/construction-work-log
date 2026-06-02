const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const workRoutes = require('./routes/workRoutes');
const { getWorkTypes } = require('./controllers/workController');

// Load environment variables
dotenv.config();

// Initialize Express app
const app = express();
const port = process.env.PORT || 5000;
const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/construction-work-log';

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get('/api/work-types', getWorkTypes);
app.use('/api/work-entries', workRoutes);
app.get('/', (req, res) => res.send('Construction Work Log API'));

// Connect to MongoDB and start server
mongoose
  .connect(mongoUri)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(port, () => console.log(`Server running on port ${port}`));
  })
  .catch((error) => {
    console.error('MongoDB connection error', error);
    process.exit(1);
  });
