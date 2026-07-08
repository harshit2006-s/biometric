import SyncRow from './SyncRow';
import LoadingSkeleton from './LoadingSkeleton';
import EmptyState from '../common/EmptyState';
import { MdSyncProblem } from 'react-icons/md';

export default function SyncTable({ syncs, onView, onRetryResult, isLoading }) {
  if (isLoading) {
    return <LoadingSkeleton />;
  }

  if (syncs.length === 0) {
    return (
      <EmptyState 
        icon={MdSyncProblem}
        title="No sync history available"
        description="There are currently no sync logs matching your search and filter criteria."
      />
    );
  }

  return (
    <div className="overflow-x-auto bg-white rounded-t-2xl min-h-[500px]">
      <table className="w-full text-left border-collapse whitespace-nowrap">
        <thead>
          <tr className="border-b border-gray-100 text-sm font-semibold text-gray-500 bg-gray-50/50 sticky top-0 z-10">
            <th className="py-4 px-4 font-semibold text-gray-600">Device</th>
            <th className="py-4 px-4 font-semibold text-gray-600">Company</th>
            <th className="py-4 px-4 font-semibold text-gray-600">Model</th>
            <th className="py-4 px-4 font-semibold text-gray-600">Started At</th>
            <th className="py-4 px-4 font-semibold text-gray-600">Records (P/I)</th>
            <th className="py-4 px-4 font-semibold text-gray-600">Status</th>
            <th className="py-4 px-4 font-semibold text-gray-600">Error</th>
            <th className="py-4 px-4 font-semibold text-gray-600">Actions</th>
          </tr>
        </thead>
        <tbody className="text-sm">
          {syncs.map((sync) => (
            <SyncRow 
              key={sync.id} 
              sync={sync} 
              onView={onView}
              onRetryResult={onRetryResult}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
