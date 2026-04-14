const express = require('express');
const auth = require('../middleware/auth');
const adminOnly = require('../middleware/adminOnly');

const router = express.Router();

router.get('/', (req, res) => res.json({ message: 'Get important questions' }));
router.post('/', auth, adminOnly, (req, res) => res.json({ message: 'Add question' }));

module.exports = router;

