const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);
require('dotenv').config();
const mongoose = require('mongoose');
const Student = require('./models/Student');

const SAMPLE_STUDENTS = [
  { rollNumber: 'CS2026-001', name: 'Aarav Sharma', email: 'aarav.sharma@college.edu', department: 'CSE', year: 4, cgpa: 9.24, attendance: 94, status: 'Active' },
  { rollNumber: 'CS2026-002', name: 'Priya Patel', email: 'priya.patel@college.edu', department: 'CSE', year: 3, cgpa: 8.85, attendance: 91, status: 'Active' },
  { rollNumber: 'IT2026-003', name: 'Rohan Deshmukh', email: 'rohan.d@college.edu', department: 'IT', year: 4, cgpa: 9.10, attendance: 89, status: 'Graduated' },
  { rollNumber: 'EN2026-004', name: 'Sneha Kulkarni', email: 'sneha.k@college.edu', department: 'ENTC', year: 2, cgpa: 5.45, attendance: 68, status: 'Probation' },
  { rollNumber: 'ME2026-005', name: 'Vikram Joshi', email: 'vikram.j@college.edu', department: 'Mechanical', year: 3, cgpa: 7.30, attendance: 82, status: 'Active' },
  { rollNumber: 'CV2026-006', name: 'Ananya Nair', email: 'ananya.n@college.edu', department: 'Civil', year: 1, cgpa: 8.60, attendance: 96, status: 'Active' },
  { rollNumber: 'CS2026-007', name: 'Karan Mehta', email: 'karan.m@college.edu', department: 'CSE', year: 2, cgpa: 5.80, attendance: 71, status: 'Probation' },
  { rollNumber: 'IT2026-008', name: 'Divya Reddy', email: 'divya.r@college.edu', department: 'IT', year: 3, cgpa: 8.15, attendance: 88, status: 'Active' },
  { rollNumber: 'EN2026-009', name: 'Siddharth Verma', email: 'siddharth.v@college.edu', department: 'ENTC', year: 4, cgpa: 8.92, attendance: 93, status: 'Graduated' },
  { rollNumber: 'ME2026-010', name: 'Neha Gokhale', email: 'neha.g@college.edu', department: 'Mechanical', year: 2, cgpa: 6.40, attendance: 72, status: 'Active' },
  { rollNumber: 'CV2026-011', name: 'Aditya Rao', email: 'aditya.r@college.edu', department: 'Civil', year: 4, cgpa: 7.85, attendance: 85, status: 'Graduated' },
  { rollNumber: 'CS2026-012', name: 'Meera Iyer', email: 'meera.i@college.edu', department: 'CSE', year: 1, cgpa: 9.05, attendance: 97, status: 'Active' },
  { rollNumber: 'IT2026-013', name: 'Arjun Pawar', email: 'arjun.p@college.edu', department: 'IT', year: 2, cgpa: 5.20, attendance: 64, status: 'Probation' },
  { rollNumber: 'EN2026-014', name: 'Kavya Sawant', email: 'kavya.s@college.edu', department: 'ENTC', year: 3, cgpa: 7.95, attendance: 86, status: 'Active' },
  { rollNumber: 'ME2026-015', name: 'Omkar Shinde', email: 'omkar.s@college.edu', department: 'Mechanical', year: 4, cgpa: 8.55, attendance: 90, status: 'Graduated' },
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB for seeding...');

    await Student.deleteMany({});
    await Student.insertMany(SAMPLE_STUDENTS);

    console.log(`Seeded ${SAMPLE_STUDENTS.length} students successfully!`);
    process.exit(0);
  } catch (err) {
    console.error('Seed Error:', err.message);
    process.exit(1);
  }
}

seedDatabase();