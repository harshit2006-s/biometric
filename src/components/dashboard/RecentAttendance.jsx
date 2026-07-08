const DUMMY_RECORDS = Array.from({ length: 10 }).map((_, i) => ({
  id: `EMP-${1000 + i}`,
  name: `Employee ${i + 1}`,
  device: i % 2 === 0 ? 'Main Gate' : 'HR-01',
  time: new Date(Date.now() - i * 3600000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  status: i % 3 === 0 ? 'OUT' : 'IN'
}));

export default function RecentAttendance() {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm shadow-gray-200/50 border border-gray-100 overflow-hidden flex flex-col h-full">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-gray-800">Recent Attendance</h3>
        <button className="text-sm font-medium text-primary hover:text-primary/80 transition-colors">
          View All
        </button>
      </div>
      <div className="overflow-x-auto flex-1">
        <table className="w-full text-left border-collapse whitespace-nowrap">
          <thead>
            <tr className="border-b border-gray-100 text-sm font-semibold text-gray-500 bg-gray-50/50">
              <th className="py-3 px-4 rounded-tl-lg">Employee</th>
              <th className="py-3 px-4">Employee ID</th>
              <th className="py-3 px-4">Device</th>
              <th className="py-3 px-4">Punch Time</th>
              <th className="py-3 px-4 rounded-tr-lg">Status</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {DUMMY_RECORDS.map((record, idx) => (
              <tr key={idx} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors last:border-b-0">
                <td className="py-3 px-4 font-medium text-gray-800">{record.name}</td>
                <td className="py-3 px-4 text-gray-500">{record.id}</td>
                <td className="py-3 px-4 text-gray-600">{record.device}</td>
                <td className="py-3 px-4 text-gray-600">{record.time}</td>
                <td className="py-3 px-4">
                  <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${
                    record.status === 'IN' 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-red-100 text-red-700'
                  }`}>
                    {record.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
