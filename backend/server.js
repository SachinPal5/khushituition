require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const sequelize = require('./config/database');

// Import models
const Student = require('./models/Student');
const User = require('./models/User');

const authRoutes = require('./routes/auth');
const studentRoutes = require('./routes/students');
const attendanceRoutes = require('./routes/attendance');
const feeRoutes = require('./routes/fees');
const scoreRoutes = require('./routes/scores');
const materialRoutes = require('./routes/materials');
const ncertRoutes = require('./routes/ncert');
const questionRoutes = require('./routes/questions');
const videoRoutes = require('./routes/videos');
const enquiryRoutes = require('./routes/enquiries');
const dashboardRoutes = require('./routes/dashboard');
const reportRoutes = require('./routes/reports');

const errorHandler = require('./middleware/error');

const app = express();
const PORT = process.env.PORT || 8080;

// Middleware
app.use(cors({ origin: 'http://localhost:3000', credentials: true }));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Routes - public first, then protected
app.use('/api/auth', authRoutes);
app.use('/api/ncert', ncertRoutes); // public
app.use('/api/questions', questionRoutes); // public
app.use('/api/videos', videoRoutes); // public
app.use('/api/enquiries', enquiryRoutes); // public POST, protected GET/PUT
app.use('/api/materials', materialRoutes); // tiered access
app.use('/api/students', studentRoutes);
app.use('/api/attendance', attendanceRoutes);
app.use('/api/fees', feeRoutes);
app.use('/api/scores', scoreRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/reports', reportRoutes);

// Global error handler
app.use(errorHandler);

// SQLite connect and sync
sequelize.authenticate()
  .then(() => {
    console.log('✅ SQLite database connected');
    // Sync all models
    return sequelize.sync({ alter: false });
  })
  .then(() => console.log('✅ Database tables synced'))
  .catch(err => console.error('❌ Database error:', err));

app.listen(PORT, () => {
  console.log(`🚀 Backend running on http://localhost:${PORT}`);
});

module.exports = app;

