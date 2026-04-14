const NcertSolution = require('../models/NcertSolution');

// Public
exports.getNcert = async (req, res) => {
  try {
    const { class: cls, subject, board } = req.query;
    const query = { isActive: true };
    if (cls) query.class = cls;
    if (subject) query.subject = subject;
    if (board) query.boards = board;
    
    const ncert = await NcertSolution.find(query).sort({ chapterNo: 1 });
    res.json(ncert);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getNcertById = async (req, res) => {
  // single chapter
  res.json({ message: 'Ncert chapter' });
};

// Admin CRUD

