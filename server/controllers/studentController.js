const Student = require('../models/Student');

// GET /api/students?search=&department=&status=&page=1&limit=10
exports.getStudents = async (req, res, next) => {
  try {
    const { search, department, status, page = 1, limit = 10 } = req.query;
    const query = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { rollNumber: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }
    if (department) query.department = department;
    if (status) query.status = status;

    const skip = (Number(page) - 1) * Number(limit);
    const [students, total] = await Promise.all([
      Student.find(query).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
      Student.countDocuments(query),
    ]);

    res.json({
      students,
      total,
      page: Number(page),
      totalPages: Math.ceil(total / Number(limit)) || 1,
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/students/stats
exports.getStudentStats = async (req, res, next) => {
  try {
    const [stats] = await Student.aggregate([
      {
        $group: {
          _id: null,
          totalStudents: { $sum: 1 },
          avgCgpa: { $avg: '$cgpa' },
          departments: { $addToSet: '$department' },
          deansList: { $sum: { $cond: [{ $gte: ['$cgpa', 8.5] }, 1, 0] } },
          atRisk: {
            $sum: {
              $cond: [{ $or: [{ $lt: ['$attendance', 75] }, { $lt: ['$cgpa', 6.0] }] }, 1, 0],
            },
          },
        },
      },
      {
        $project: {
          _id: 0,
          totalStudents: 1,
          avgCgpa: { $round: ['$avgCgpa', 2] },
          activeDepartments: { $size: '$departments' },
          deansList: 1,
          atRisk: 1,
        },
      },
    ]);

    res.json(
      stats || { totalStudents: 0, avgCgpa: 0, activeDepartments: 0, deansList: 0, atRisk: 0 }
    );
  } catch (err) {
    next(err);
  }
};

exports.getStudentById = async (req, res, next) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json(student);
  } catch (err) {
    next(err);
  }
};

exports.createStudent = async (req, res, next) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json(student);
  } catch (err) {
    next(err);
  }
};

exports.updateStudent = async (req, res, next) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json(student);
  } catch (err) {
    next(err);
  }
};

exports.deleteStudent = async (req, res, next) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json({ message: 'Student deleted successfully' });
  } catch (err) {
    next(err);
  }
};