import AttendanceRow from './AttendanceRow';
import LoadingSkeleton from './LoadingSkeleton';
import EmptyState from '../common/EmptyState';
import { MdAccessTime } from 'react-icons/md';

export default function AttendanceTable({ logs, onView, isLoading }) {
  if (isLoading) {
    return <LoadingSkeleton />;
  }

  if (logs.length === 0) {
    return (
      <EmptyState 
        icon={MdAccessTime}
        title="No attendance records found"
        description="There are currently no attendance logs matching your search and filter criteria."
      />
    );
  }

  return (
    <div className="overflow-x-auto bg-white rounded-t-2xl min-h-[500px]">
      <table className="w-full text-left border-collapse whitespace-nowrap">
        <thead>
          <tr className="border-b border-gray-100 text-sm font-semibold text-gray-500 bg-gray-50/50 sticky top-0 z-10">
            <th className="py-4 px-4 font-semibold text-gray-600">Employee</th>
            <th className="py-4 px-4 font-semibold text-gray-600">Company</th>
            <th className="py-4 px-4 font-semibold text-gray-600">Department</th>
            <th className="py-4 px-4 font-semibold text-gray-600">Device</th>
            <th className="py-4 px-4 font-semibold text-gray-600">Date & Time</th>
            <th className="py-4 px-4 font-semibold text-gray-600">Type</th>
            <th className="py-4 px-4 font-semibold text-gray-600">Verification</th>
            <th className="py-4 px-4 font-semibold text-gray-600">Status</th>
            <th className="py-4 px-4 font-semibold text-gray-600">Working Hours</th>
            <th className="py-4 px-4 font-semibold text-gray-600">Actions</th>
          </tr>
        </thead>
        <tbody className="text-sm">
          {logs.map((log) => (
            <AttendanceRow 
              key={log.id} 
              log={log} 
              onView={onView}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
