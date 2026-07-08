import { MdVisibility } from 'react-icons/md';
import StatusBadge from './StatusBadge';
import RetryButton from './RetryButton';

export default function SyncRow({ sync, onView, onRetryResult }) {
  return (
    <tr className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
      <td className="py-3 px-4">
        <div className="font-medium text-gray-800">{sync.deviceName}</div>
        <div className="text-xs text-gray-500 mt-0.5">{sync.ipAddress}</div>
      </td>
      <td className="py-3 px-4 text-gray-600">{sync.company}</td>
      <td className="py-3 px-4 text-gray-600">{sync.model}</td>
      <td className="py-3 px-4">
        <div className="text-gray-800">{sync.startedAt}</div>
        <div className="text-xs text-gray-500 mt-0.5">Duration: {sync.duration}</div>
      </td>
      <td className="py-3 px-4 text-gray-600">
        <span className="text-green-600 font-medium">{sync.recordsPulled}</span> / <span className="text-blue-600 font-medium">{sync.recordsInserted}</span>
      </td>
      <td className="py-3 px-4">
        <StatusBadge status={sync.status} />
      </td>
      <td className="py-3 px-4">
        {sync.errorMessage ? (
          <div className="max-w-[200px] truncate text-red-600 text-sm" title={sync.errorMessage}>
            {sync.errorMessage}
          </div>
        ) : (
          <span className="text-gray-400 text-sm">-</span>
        )}
      </td>
      <td className="py-3 px-4">
        <div className="flex items-center gap-2">
          <button 
            onClick={() => onView(sync)}
            className="p-1.5 text-gray-400 hover:text-primary hover:bg-primary/10 rounded-lg transition-colors group relative outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
          >
            <MdVisibility className="text-lg" />
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 pointer-events-none group-hover:opacity-100 whitespace-nowrap transition-opacity z-10">
              View Details
            </div>
          </button>
          
          <RetryButton syncId={sync.id} onRetryResult={onRetryResult} />
        </div>
      </td>
    </tr>
  );
}
