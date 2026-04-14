const express = require('express');
const authController = require('../controllers/authController');
const auth = require('../middleware/auth');

const router = express.Router();

router.post('/login', authController.login);
router.post('/register', authController.register); // first admin only
router.get('/me', auth, authController.me);

module.exports = router;

