import { MdCheckCircle, MdError, MdCloudSync, MdWarning } from 'react-icons/md';

const ACTIVITIES = [
  { id: 1, text: 'Device HR-01 synced successfully', time: '2 mins ago', icon: MdCheckCircle, color: 'text-green-500', bg: 'bg-green-50' },
  { id: 2, text: 'Main Gate offline', time: '15 mins ago', icon: MdError, color: 'text-red-500', bg: 'bg-red-50' },
  { id: 3, text: 'Warehouse synced', time: '1 hour ago', icon: MdCloudSync, color: 'text-blue-500', bg: 'bg-blue-50' },
  { id: 4, text: 'Reception timeout', time: '3 hours ago', icon: MdWarning, color: 'text-yellow-500', bg: 'bg-yellow-50' },
];

export default function RecentActivity() {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm shadow-gray-200/50 border border-gray-100 h-full flex flex-col">
      <h3 className="text-lg font-bold text-gray-800 mb-6">Recent Activity</h3>
      <div className="flex-1 space-y-6">
        {ACTIVITIES.map((activity, idx) => (
          <div key={activity.id} className="relative flex gap-4">
            {/* Timeline line */}
            {idx !== ACTIVITIES.length - 1 && (
              <div className="absolute top-8 left-5 -bottom-6 w-0.5 bg-gray-100" />
            )}
            <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 z-10 ${activity.bg}`}>
              <activity.icon className={`text-xl ${activity.color}`} />
            </div>
            <div className="pt-2">
              <p className="text-sm font-medium text-gray-800">{activity.text}</p>
              <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
            </div>
          </div>
        ))}
      </div>
      <button className="w-full mt-6 py-2 px-4 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
        View All Logs
      </button>
    </div>
  );
}
