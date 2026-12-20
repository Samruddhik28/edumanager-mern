import Charts from './Charts';
import { useEffect, useState, useCallback } from 'react';
import {
  Users, Award, AlertTriangle, TrendingUp,
  Plus, Search, Pencil, Trash2, X, GraduationCap
} from 'lucide-react';
import {
  fetchStudents, fetchStats, createStudent, updateStudent, deleteStudent
} from './api';

const EMPTY_FORM = {
  rollNumber: '',
  name: '',
  email: '',
  department: 'CSE',
  year: 1,
  cgpa: '',
  attendance: '',
  status: 'Active',
};

const DEPARTMENTS = ['CSE', 'IT', 'ENTC', 'Mechanical', 'Civil'];
const STATUSES = ['Active', 'Probation', 'Graduated'];

export default function App() {
  const [students, setStudents] = useState([]);
  const [stats, setStats] = useState({
    totalStudents: 0, avgCgpa: 0, activeDepartments: 0, deansList: 0, atRisk: 0,
  });
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('');
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [formError, setFormError] = useState('');

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [listRes, statsRes] = await Promise.all([
        fetchStudents({ search, department, status, page, limit: 8 }),
        fetchStats(),
      ]);
      setStudents(listRes.data.students);
      setTotalPages(listRes.data.totalPages);
      setStats(statsRes.data);
    } catch (err) {
      console.error('Error loading data:', err);
    } finally {
      setLoading(false);
    }
  }, [search, department, status, page]);

  useEffect(() => {
    const timer = setTimeout(loadData, 250);
    return () => clearTimeout(timer);
  }, [loadData]);

  const openAdd = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setFormError('');
    setModalOpen(true);
  };

  const openEdit = (student) => {
    setEditingId(student._id);
    setForm({
      rollNumber: student.rollNumber,
      name: student.name,
      email: student.email,
      department: student.department,
      year: student.year,
      cgpa: student.cgpa,
      attendance: student.attendance,
      status: student.status,
    });
    setFormError('');
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    try {
      const payload = {
        ...form,
        year: Number(form.year),
        cgpa: Number(form.cgpa),
        attendance: Number(form.attendance || 0),
      };
      if (editingId) {
        await updateStudent(editingId, payload);
      } else {
        await createStudent(payload);
      }
      setModalOpen(false);
      loadData();
    } catch (err) {
      setFormError(err.response?.data?.message || 'Failed to save student.');
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete student "${name}"?`)) return;
    try {
      await deleteStudent(id);
      loadData();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete student.');
    }
  };

  const statusBadge = (s) => {
    if (s === 'Active') return 'bg-emerald-100 text-emerald-700';
    if (s === 'Probation') return 'bg-amber-100 text-amber-700';
    return 'bg-slate-200 text-slate-700';
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* Header */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-600 text-white rounded-lg">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">EduManager</h1>
              <p className="text-xs text-slate-500">Student Management & KPI Dashboard</p>
            </div>
          </div>
          <button
            onClick={openAdd}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Add Student
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8 space-y-6">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <KpiCard title="Total Students" value={stats.totalStudents} icon={<Users className="w-5 h-5 text-indigo-600" />} bg="bg-indigo-50" />
          <KpiCard title="Average CGPA" value={stats.avgCgpa ?? 0} icon={<TrendingUp className="w-5 h-5 text-blue-600" />} bg="bg-blue-50" />
          <KpiCard title="Dean's List (≥8.5)" value={stats.deansList} icon={<Award className="w-5 h-5 text-emerald-600" />} bg="bg-emerald-50" />
          <KpiCard title="At-Risk (<6.0 / <75%)" value={stats.atRisk} icon={<AlertTriangle className="w-5 h-5 text-rose-600" />} bg="bg-rose-50" />
        </div>

{/* Analytics Charts */}
<Charts students={students} />
        {/* Filters */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by name, roll number, or email..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <select
            value={department}
            onChange={(e) => { setDepartment(e.target.value); setPage(1); }}
            className="px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="">All Departments</option>
            {DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
          <select
            value={status}
            onChange={(e) => { setStatus(e.target.value); setPage(1); }}
            className="px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="">All Statuses</option>
            {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-slate-600 font-medium border-b border-slate-200">
                <tr>
                  <th className="px-5 py-3">Roll No</th>
                  <th className="px-5 py-3">Student</th>
                  <th className="px-5 py-3">Dept</th>
                  <th className="px-5 py-3">Year</th>
                  <th className="px-5 py-3">CGPA</th>
                  <th className="px-5 py-3">Attendance</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr><td colSpan="8" className="text-center py-10 text-slate-400">Loading students...</td></tr>
                ) : students.length === 0 ? (
                  <tr><td colSpan="8" className="text-center py-10 text-slate-400">No students found. Click &quot;Add Student&quot; to get started.</td></tr>
                ) : (
                  students.map((s) => (
                    <tr key={s._id} className="hover:bg-slate-50">
                      <td className="px-5 py-3 font-mono text-xs text-slate-600">{s.rollNumber}</td>
                      <td className="px-5 py-3">
                        <div className="font-medium text-slate-900">{s.name}</div>
                        <div className="text-xs text-slate-500">{s.email}</div>
                      </td>
                      <td className="px-5 py-3">{s.department}</td>
                      <td className="px-5 py-3">Year {s.year}</td>
                      <td className="px-5 py-3 font-semibold">{s.cgpa.toFixed(2)}</td>
                      <td className="px-5 py-3">{s.attendance}%</td>
                      <td className="px-5 py-3">
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${statusBadge(s.status)}`}>
                          {s.status}
                        </span>
                      </td>
                      <td className="px-5 py-3 text-right space-x-2">
                        <button onClick={() => openEdit(s)} className="p-1.5 text-slate-500 hover:text-indigo-600 rounded cursor-pointer" title="Edit">
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button onClick={() => handleDelete(s._id, s.name)} className="p-1.5 text-slate-500 hover:text-rose-600 rounded cursor-pointer" title="Delete">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="px-5 py-3 border-t border-slate-200 flex items-center justify-between text-sm text-slate-600">
            <span>Page {page} of {totalPages}</span>
            <div className="space-x-2">
              <button
                disabled={page <= 1}
                onClick={() => setPage((p) => p - 1)}
                className="px-3 py-1 border border-slate-300 rounded-lg disabled:opacity-40 hover:bg-slate-50 cursor-pointer"
              >
                Prev
              </button>
              <button
                disabled={page >= totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="px-3 py-1 border border-slate-300 rounded-lg disabled:opacity-40 hover:bg-slate-50 cursor-pointer"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-lg w-full p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold">{editingId ? 'Edit Student' : 'Add New Student'}</h2>
              <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-slate-600 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            {formError && (
              <div className="mb-4 p-3 rounded-lg bg-rose-50 text-rose-700 text-sm border border-rose-200">
                {formError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Roll Number</label>
                <input required value={form.rollNumber} onChange={(e) => setForm({ ...form, rollNumber: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" placeholder="CS2026-001" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Full Name</label>
                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" placeholder="Aarav Sharma" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-slate-600 mb-1">Email</label>
                <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" placeholder="aarav@college.edu" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Department</label>
                <select value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white">
                  {DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Year (1–4)</label>
                <input required type="number" min="1" max="4" value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">CGPA (0–10)</label>
                <input required type="number" step="0.01" min="0" max="10" value={form.cgpa} onChange={(e) => setForm({ ...form, cgpa: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" placeholder="8.75" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Attendance (%)</label>
                <input required type="number" min="0" max="100" value={form.attendance} onChange={(e) => setForm({ ...form, attendance: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" placeholder="88" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-slate-600 mb-1">Status</label>
                <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white">
                  {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div className="sm:col-span-2 flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setModalOpen(false)}
                  className="px-4 py-2 border border-slate-300 rounded-lg text-sm hover:bg-slate-50 cursor-pointer">
                  Cancel
                </button>
                <button type="submit"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-medium cursor-pointer">
                  {editingId ? 'Save Changes' : 'Add Student'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function KpiCard({ title, value, icon, bg }) {
  return (
    <div className="bg-white p-5 rounded-xl border border-slate-200 flex items-center justify-between">
      <div>
        <p className="text-xs font-medium text-slate-500">{title}</p>
        <p className="text-2xl font-bold text-slate-900 mt-1">{value}</p>
      </div>
      <div className={`p-3 rounded-lg ${bg}`}>{icon}</div>
    </div>
  );
}