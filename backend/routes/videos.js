const express = require('express');
const auth = require('../middleware/auth');
const adminOnly = require('../middleware/adminOnly');

const router = express.Router();

router.get('/', (req, res) => res.json({ message: 'Get videos' }));
router.get('/featured', (req, res) => res.json({ message: 'Featured videos' }));
router.post('/', auth, adminOnly, (req, res) => res.json({ message: 'Add video' }));

module.exports = router;

