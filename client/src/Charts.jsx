import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';

const STATUS_COLORS = {
  Active: '#10b981',     // emerald
  Probation: '#f59e0b',  // amber
  Graduated: '#64748b',  // slate
};

export default function Charts({ students }) {
  // 1. Average CGPA by Department
  const deptMap = {};
  students.forEach((s) => {
    if (!deptMap[s.department]) {
      deptMap[s.department] = { total: 0, count: 0 };
    }
    deptMap[s.department].total += s.cgpa;
    deptMap[s.department].count += 1;
  });

  const deptData = Object.entries(deptMap).map(([department, val]) => ({
    department,
    avgCgpa: Number((val.total / val.count).toFixed(2)),
  }));

  // 2. Student Status Breakdown
  const statusMap = { Active: 0, Probation: 0, Graduated: 0 };
  students.forEach((s) => {
    if (statusMap[s.status] !== undefined) {
      statusMap[s.status] += 1;
    }
  });

  const statusData = Object.entries(statusMap)
    .filter(([, count]) => count > 0)
    .map(([name, value]) => ({ name, value }));

  if (students.length === 0) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {/* Bar Chart: Avg CGPA by Department */}
      <div className="bg-white p-5 rounded-xl border border-slate-200">
        <h2 className="text-sm font-semibold text-slate-800 mb-4">
          Average CGPA by Department
        </h2>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={deptData} margin={{ top: 5, right: 16, left: -16, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="department" tick={{ fontSize: 12 }} />
              <YAxis domain={[0, 10]} tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="avgCgpa" name="Avg CGPA" fill="#4f46e5" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Pie Chart: Status Breakdown */}
      <div className="bg-white p-5 rounded-xl border border-slate-200">
        <h2 className="text-sm font-semibold text-slate-800 mb-4">
          Student Status Breakdown
        </h2>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={statusData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={85}
                paddingAngle={3}
              >
                {statusData.map((entry) => (
                  <Cell key={entry.name} fill={STATUS_COLORS[entry.name]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend verticalAlign="bottom" height={24} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}