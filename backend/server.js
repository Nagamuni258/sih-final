const express = require('express');
const cors = require('cors');
const { sequelize } = require('./models');
require('dotenv').config();

const app = express();

// ── Middleware ──
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static frontend files from the parent directory
const path = require('path');
app.use(express.static(path.join(__dirname, '../')));

// ── API Routes ──
app.use('/api/auth', require('./routes/auth'));
app.use('/api/packages', require('./routes/packages'));
app.use('/api/accommodations', require('./routes/accommodations'));
app.use('/api/bookings', require('./routes/bookings'));
app.use('/api/contact', require('./routes/contact'));

// ── Health Check ──
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'GoSikkim API is running!' });
});

// ── Root Route ──
app.get('/', (req, res) => {
  res.json({
    name: 'GoSikkim Backend API',
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth (POST /signup, POST /login, GET /profile)',
      packages: '/api/packages (GET /, GET /:id)',
      accommodations: '/api/accommodations (GET /, GET /:id)',
      bookings: '/api/bookings (POST /, GET /, GET /:id, PATCH /:id)',
      contact: '/api/contact (POST /, GET /)',
      health: '/api/health'
    }
  });
});

// ── 404 Handler ──
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found.' });
});

// ── Error Handler ──
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error.' });
});

// ── Start Server ──
const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    // Test database connection
    await sequelize.authenticate();
    console.log('✅ MySQL connected successfully!');

    // Sync all models (creates tables if they don't exist)
    await sequelize.sync({ alter: false });
    console.log('✅ Database tables synced!');

    app.listen(PORT, () => {
      console.log(`🚀 GoSikkim API server running on http://localhost:${PORT}`);
      console.log(`📋 API docs available at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('❌ Unable to start server:', error.message);
    console.error('\n💡 Make sure:');
    console.error('   1. MySQL is running on localhost:3306');
    console.error('   2. Database "gosikkim" exists (run: CREATE DATABASE gosikkim;)');
    console.error('   3. Check DB_USER and DB_PASSWORD in .env');
    process.exit(1);
  }
}

startServer();
