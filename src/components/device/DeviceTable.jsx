import { Link } from 'react-router-dom';
import DeviceRow from './DeviceRow';
import EmptyState from '../common/EmptyState';
import { MdDevices } from 'react-icons/md';

export default function DeviceTable({ devices, onView, onEdit, onDelete, onSyncComplete }) {
  if (devices.length === 0) {
    return (
      <EmptyState 
        icon={MdDevices}
        title="No devices found"
        description="There are currently no devices matching your criteria, or you haven't added any yet."
        action={
          <Link 
            to="/add-device"
            className="px-6 py-2.5 bg-primary hover:bg-blue-700 text-white font-medium rounded-xl transition-colors shadow-sm shadow-primary/30"
          >
            Add First Device
          </Link>
        }
      />
    );
  }

  return (
    <div className="overflow-x-auto bg-white rounded-t-2xl">
      <table className="w-full text-left border-collapse whitespace-nowrap">
        <thead>
          <tr className="border-b border-gray-100 text-sm font-semibold text-gray-500 bg-gray-50/50">
            <th className="py-4 px-4 font-semibold text-gray-600">Device Name</th>
            <th className="py-4 px-4 font-semibold text-gray-600">Company</th>
            <th className="py-4 px-4 font-semibold text-gray-600">Model</th>
            <th className="py-4 px-4 font-semibold text-gray-600">IP Address</th>
            <th className="py-4 px-4 font-semibold text-gray-600">Port</th>
            <th className="py-4 px-4 font-semibold text-gray-600">Serial Number</th>
            <th className="py-4 px-4 font-semibold text-gray-600">Location</th>
            <th className="py-4 px-4 font-semibold text-gray-600">Status</th>
            <th className="py-4 px-4 font-semibold text-gray-600">Last Sync</th>
            <th className="py-4 px-4 font-semibold text-gray-600">Actions</th>
          </tr>
        </thead>
        <tbody className="text-sm">
          {devices.map((device) => (
            <DeviceRow 
              key={device.id} 
              device={device} 
              onView={onView}
              onEdit={onEdit}
              onDelete={onDelete}
              onSyncComplete={onSyncComplete}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
