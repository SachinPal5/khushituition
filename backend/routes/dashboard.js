const express = require('express');
const auth = require('../middleware/auth');
const adminOnly = require('../middleware/adminOnly');

const router = express.Router();

router.use(auth, adminOnly);
router.get('/stats', (req, res) => res.json({ message: 'Dashboard stats' }));

module.exports = router;

