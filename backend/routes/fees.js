const express = require('express');
const { generateReceiptNo } = require('../utils/receiptNo');
const FeePayment = require('../models/FeePayment');
const auth = require('../middleware/auth');
const adminOnly = require('../middleware/studentOrAdmin');

const router = express.Router();

router.use(auth, adminOnly);

router.post('/payment', async (req, res) => {
  try {
    const { studentId, month, amountPaid, paymentDate, paymentMode, note } = req.body;
    const student = await Student.findById(studentId);
    const amountDue = student.monthlyFees;
    const balance = amountDue - amountPaid;

    const receiptNo = await generateReceiptNo();

    const payment = new FeePayment({
      studentId,
      month,
      amountDue,
      amountPaid,
      balance: Math.max(0, balance),
      paymentDate: new Date(paymentDate),
      paymentMode,
      receiptNo,
      note
    });
    await payment.save();

    res.json({ payment, receiptNo });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

