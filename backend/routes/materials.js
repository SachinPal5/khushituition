const express = require('express');
const { getMaterials } = require('../controllers/materialController');
const auth = require('../middleware/auth');
const adminOnly = require('../middleware/adminOnly');
const studentOrAdmin = require('../middleware/studentOrAdmin');

const router = express.Router();

// Public: isPublic only
router.get('/', getMaterials);

// Protected CRUD admin only
router.use(auth);
router.use(adminOnly);
router.post('/', /* create */ (req, res) => res.json({ message: 'Create material' }));
router.put('/:id', /* update */ (req, res) => res.json({ message: 'Update material' }));
router.delete('/:id', /* delete */ (req, res) => res.json({ message: 'Delete material' }));

module.exports = router;

