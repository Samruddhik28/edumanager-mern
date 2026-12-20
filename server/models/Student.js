const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema(
  {
    rollNumber: { type: String, required: [true, 'Roll number is required'], unique: true, trim: true },
    name: { type: String, required: [true, 'Name is required'], trim: true },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email'],
    },
    department: {
      type: String,
      required: [true, 'Department is required'],
      enum: ['CSE', 'IT', 'ENTC', 'Mechanical', 'Civil'],
    },
    year: { type: Number, required: true, min: 1, max: 4 },
    cgpa: { type: Number, required: true, min: 0, max: 10 },
    attendance: { type: Number, default: 0, min: 0, max: 100 },
    status: { type: String, enum: ['Active', 'Probation', 'Graduated'], default: 'Active' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Student', studentSchema);