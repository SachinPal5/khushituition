const mongoose = require('mongoose');

const ncertSchema = new mongoose.Schema({
  class: { type: Number, min: 6, max: 12, required: true },
  subject: { type: String, required: true },
  chapterNo: { type: Number, required: true },
  chapterName: { type: String, required: true },
  boards: [{ type: String, enum: ['CBSE', 'ICSE', 'GSEB'] }],
  googleDriveUrl: { type: String, required: true },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

ncertSchema.index({ class: 1, subject: 1, chapterNo: 1 });

module.exports = mongoose.model('NcertSolution', ncertSchema);

