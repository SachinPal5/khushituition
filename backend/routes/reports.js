const express = require('express');
const auth = require('../middleware/auth');
const adminOnly = require('../middleware/adminOnly');

const router = express.Router();

router.use(auth, adminOnly);

router.get('/student/:id', (req, res) => res.json({ message: 'Student report' }));
router.get('/attendance', (req, res) => res.json({ message: 'Attendance report' }));
router.get('/fees', (req, res) => res.json({ message: 'Fees report' }));

module.exports = router;

