import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Mon', attendance: 240 },
  { name: 'Tue', attendance: 260 },
  { name: 'Wed', attendance: 250 },
  { name: 'Thu', attendance: 280 },
  { name: 'Fri', attendance: 290 },
  { name: 'Sat', attendance: 120 },
  { name: 'Sun', attendance: 50 },
];

export default function AttendanceChart() {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm shadow-gray-200/50 border border-gray-100 h-full">
      <h3 className="text-lg font-bold text-gray-800 mb-6">Attendance Overview</h3>
      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
            <Tooltip 
              contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)' }}
            />
            <Line type="monotone" dataKey="attendance" stroke="#2563eb" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
