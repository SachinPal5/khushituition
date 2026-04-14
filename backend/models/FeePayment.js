const mongoose = require('mongoose');

const feePaymentSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  month: { type: String, required: true }, // YYYY-MM
  amountDue: { type: Number, required: true },
  amountPaid: { type: Number, required: true, min: 0 },
  balance: { type: Number, min: 0 },
  paymentDate: { type: Date, required: true },
  paymentMode: { type: String, enum: ['Cash', 'UPI', 'Bank'], required: true },
  receiptNo: { type: String, unique: true, required: true },
  note: String
}, { timestamps: true });

feePaymentSchema.index({ studentId: 1, month: 1 });
feePaymentSchema.index({ receiptNo: 1 });

module.exports = mongoose.model('FeePayment', feePaymentSchema);

