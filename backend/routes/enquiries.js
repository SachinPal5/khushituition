const express = require('express');
const enquiryController = require('../controllers/enquiryController');
const auth = require('../middleware/auth');
const adminOnly = require('../middleware/adminOnly');

const router = express.Router();

// Public POST
router.post('/', enquiryController.createEnquiry);

// Admin protected
router.use(auth, adminOnly);
router.get('/', enquiryController.getEnquiries);
router.put('/:id', enquiryController.updateEnquiry);

module.exports = router;

