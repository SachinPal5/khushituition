const mongoose = require('mongoose');

const testScoreSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  subject: { type: String, required: true },
  date: { type: Date, required: true },
  marksObtained: { type: Number, required: true, min: 0 },
  totalMarks: { type: Number, required: true, min: 1 },
  examType: { type: String, enum: ['Weekly', 'Monthly', 'Unit', 'Final'], required: true }
}, { timestamps: true });

testScoreSchema.index({ studentId: 1, date: 1 });
testScoreSchema.index({ studentId: 1, subject: 1 });

module.exports = mongoose.model('TestScore', testScoreSchema);

