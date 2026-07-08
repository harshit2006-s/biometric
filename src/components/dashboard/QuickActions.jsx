import { MdAdd, MdList, MdSync, MdPeople } from 'react-icons/md';

export default function QuickActions() {
  const actions = [
    { label: 'Add Device', icon: MdAdd, color: 'text-primary bg-primary/10 hover:bg-primary hover:text-white border-primary/20' },
    { label: 'View Attendance', icon: MdList, color: 'text-indigo-600 bg-indigo-50 hover:bg-indigo-600 hover:text-white border-indigo-100' },
    { label: 'Sync Devices', icon: MdSync, color: 'text-teal-600 bg-teal-50 hover:bg-teal-600 hover:text-white border-teal-100' },
    { label: 'Manage Employees', icon: MdPeople, color: 'text-rose-600 bg-rose-50 hover:bg-rose-600 hover:text-white border-rose-100' },
  ];

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm shadow-gray-200/50 border border-gray-100 h-full flex flex-col">
      <h3 className="text-lg font-bold text-gray-800 mb-6">Quick Actions</h3>
      <div className="grid grid-cols-2 gap-4 flex-1">
        {actions.map((action, idx) => (
          <button 
            key={idx}
            className={`flex flex-col items-center justify-center p-4 rounded-xl border transition-all duration-300 shadow-sm ${action.color}`}
          >
            <action.icon className="text-3xl mb-2" />
            <span className="font-semibold text-sm text-center">{action.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
