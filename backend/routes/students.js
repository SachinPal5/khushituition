const express = require('express');
const studentController = require('../controllers/studentController');
const auth = require('../middleware/auth');
const adminOnly = require('../middleware/adminOnly');

const router = express.Router();

router.use(auth);
router.use(adminOnly);

router.get('/', studentController.getStudents);
router.post('/', studentController.createStudent);
router.get('/:id', studentController.getStudent);
// TODO PUT /:id DELETE /:id

module.exports = router;

