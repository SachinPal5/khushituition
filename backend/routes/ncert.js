 const express = require('express');
const ncertController = require('../controllers/ncertController');
const auth = require('../middleware/auth');
const adminOnly = require('../middleware/adminOnly');

const router = express.Router();

// Public
router.get('/', ncertController.getNcert);
router.get('/:id', ncertController.getNcertById);

// Admin CRUD
router.use(auth);
router.use(adminOnly);
router.post('/', /* create */ (req, res) => res.json({ message: 'Add NCERT' }));
router.put('/:id', /* update */ (req, res) => res.json({ message: 'Update NCERT' }));
router.delete('/:id', /* delete */ (req, res) => res.json({ message: 'Delete NCERT' }));

module.exports = router;

