const mongoose = require('mongoose');

const materialSchema = new mongoose.Schema({
  title: { type: String, required: true },
  subject: { type: String, required: true },
  std: { type: Number, min: 1, max: 12, required: true },
  board: String,
  description: String,
  type: { type: String, enum: ['google_drive', 'youtube', 'pdf_upload'], required: true },
  link: { type: String, required: true },
  isPublic: { type: Boolean, default: false },
  tags: [String],
  uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

materialSchema.index({ std: 1, subject: 1, isPublic: 1 });

module.exports = mongoose.model('Material', materialSchema);

