const mongoose = require('mongoose');

const enquirySchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  parentName: String,
  class: { type: Number, min: 1, max: 12, required: true },
  stream: { type: String, enum: ['Science', 'Commerce', 'Arts', 'Not decided'] },
  subject: String,
  board: { type: String, enum: ['CBSE', 'ICSE', 'GSEB'] },
  medium: { type: String, enum: ['English', 'Gujarati', 'Hindi'] },
  heardFrom: { type: String, enum: ['Google', 'WhatsApp', 'Friend', 'Pamphlet', 'Passing by'], required: true },
  message: String,
  status: { type: String, enum: ['new', 'contacted', 'enrolled'], default: 'new' }
}, { timestamps: true });

enquirySchema.index({ phone: 1 });
enquirySchema.index({ status: 1, createdAt: -1 });

module.exports = mongoose.model('Enquiry', enquirySchema);

