// server.js
// Entry point for the Job Portal application

const dotenv = require('dotenv');
dotenv.config(); // Load environment variables first

const app = require('./app');
const connectDB = require('./config/db');

const PORT = process.env.PORT || 5000;

// Connect to MongoDB, then start server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
  });
});
