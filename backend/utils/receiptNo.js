const FeePayment = require('../models/FeePayment');

const generateReceiptNo = async () => {
  const year = new Date().getFullYear();
  const prefix = `KGT-${year}`;

  // Find max existing for year
  const last = await FeePayment.findOne({ receiptNo: new RegExp(`^${prefix}`) })
    .sort({ createdAt: -1 });

  let num = 1;
  if (last) {
    const match = last.receiptNo.match(/KGT-(\\d{4})-(\\d{4})/);
    if (match) num = parseInt(match[2]) + 1;
  }

  return `${prefix}-${num.toString().padStart(4, '0')}`;
};

module.exports = { generateReceiptNo };

