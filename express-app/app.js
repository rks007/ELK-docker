// express-app/app.js
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Simple logging function
const log = (message, level = 'INFO') => {
  const timestamp = new Date().toISOString();
  console.log(JSON.stringify({
    timestamp,
    level,
    message,
    service: 'express-app'
  }));
};

// Middleware to log requests
app.use((req, res, next) => {
  log(`${req.method} ${req.url} - ${req.ip}`, 'INFO');
  next();
});

// Simple GET endpoint
app.get('/', (req, res) => {
  log('Home endpoint accessed', 'INFO');
  res.json({ message: 'Hi there!' });
});

// Health check endpoint
app.get('/health', (req, res) => {
  log('Health check accessed', 'INFO');
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
  log(`Express server started on port ${PORT}`, 'INFO');
});

// // Generate some periodic logs for demo
// setInterval(() => {
//   log('Periodic health log', 'INFO');
// }, 30000);

module.exports = app;