import { MdVisibility } from 'react-icons/md';
import { StatusBadge, TypeBadge, VerificationBadge } from './AttendanceBadges';

export default function AttendanceRow({ log, onView }) {
  return (
    <tr className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
      <td className="py-3 px-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden border border-gray-200 shrink-0">
            <img src={log.photo} alt={log.name} className="w-full h-full object-cover" />
          </div>
          <div>
            <div className="font-medium text-gray-800">{log.name}</div>
            <div className="text-xs text-gray-500">{log.employeeId}</div>
          </div>
        </div>
      </td>
      <td className="py-3 px-4 text-gray-600">{log.company}</td>
      <td className="py-3 px-4 text-gray-600">{log.department}</td>
      <td className="py-3 px-4 text-gray-600">{log.device}</td>
      <td className="py-3 px-4">
        <div className="font-medium text-gray-800">{log.punchDate}</div>
        <div className="text-xs text-gray-500">{log.punchTime}</div>
      </td>
      <td className="py-3 px-4">
        <TypeBadge type={log.type} />
      </td>
      <td className="py-3 px-4">
        <VerificationBadge mode={log.verificationMode} />
      </td>
      <td className="py-3 px-4">
        <StatusBadge status={log.status} />
      </td>
      <td className="py-3 px-4 text-gray-600 font-medium">{log.workingHours}</td>
      <td className="py-3 px-4">
        <button 
          onClick={() => onView(log)}
          className="flex items-center gap-1.5 px-3 py-1.5 text-primary hover:bg-primary/10 rounded-lg transition-colors text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
        >
          <MdVisibility />
          View Details
        </button>
      </td>
    </tr>
  );
}
