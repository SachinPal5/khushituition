const Enquiry = require('../models/Enquiry');

// Public POST
exports.createEnquiry = async (req, res) => {
  try {
    const enquiry = new Enquiry(req.body);
    await enquiry.save();
    res.status(201).json({ message: 'Enquiry created', id: enquiry._id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Admin GET/PUT
exports.getEnquiries = async (req, res) => {
  const { status } = req.query;
  const query = status ? { status } : {};
  const enquiries = await Enquiry.find(query).sort({ createdAt: -1 });
  res.json(enquiries);
};

exports.updateEnquiry = async (req, res) => {
  const enquiry = await Enquiry.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(enquiry);
};

