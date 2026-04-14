const Student = require('../models/Student');
const User = require('../models/User');

exports.getStudents = async (req, res) => {
  try {
    const { std, stream, search, isActive } = req.query;
    const where = { isActive: isActive !== 'false' };
    if (std) where.std = std;
    if (stream) where.stream = stream;
    
    const students = await Student.findAll({
      where,
      order: [['createdAt', 'DESC']]
    });

    if (search) {
      students = students.filter(s => 
        s.name.toLowerCase().includes(search.toLowerCase()) || 
        s.phone.includes(search)
      );
    }
    
    res.json(students);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.createStudent = async (req, res) => {
  try {
    const studentData = req.body;
    const student = await Student.create(studentData);

    // Auto-create student User
    const password = student.phone.slice(-4);
    const user = await User.create({
      name: student.name,
      phone: student.phone,
      passwordHash: password,
      role: 'student',
      studentId: student.id,
      isActive: true
    });

    res.status(201).json({ 
      student, 
      userCredentials: { phone: student.phone, password } 
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getStudent = async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id);
    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }
    res.json(student);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

