const express = require('express');
const auth = require('../middleware/auth');
const adminOnly = require('../middleware/adminOnly');

const router = express.Router();

router.use(auth, adminOnly);

router.post('/', (req, res) => res.json({ message: 'Add score' }));
router.get('/', (req, res) => res.json({ message: 'Get scores' }));

module.exports = router;

