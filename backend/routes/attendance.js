const express = require('express');
const attendanceController = require('../controllers/attendanceController');
const auth = require('../middleware/auth');
const adminOnly = require('../middleware/adminOnly');

const router = express.Router();

router.use(auth, adminOnly);

router.post('/', attendanceController.markAttendance);
router.get('/', attendanceController.getAttendanceSummary);
router.get('/summary', attendanceController.getAttendanceSummary);

module.exports = router;

