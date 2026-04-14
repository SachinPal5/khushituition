const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  class: { type: Number, min: 6, max: 12, required: true },
  subject: { type: String, required: true },
  title: { type: String, required: true },
  type: { type: String, enum: ['chapter-wise', 'full-syllabus', 'previous-year'], required: true },
  board: { type: String, enum: ['CBSE', 'ICSE', 'GSEB'], required: true },
  year: String,
  googleDriveUrl: { type: String, required: true },
  isFeatured: { type: Boolean, default: false },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

questionSchema.index({ class: 1, subject: 1 });

module.exports = mongoose.model('ImportantQuestion', questionSchema);

