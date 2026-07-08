import { MdClose } from 'react-icons/md';
import StatusBadge from './StatusBadge';

export default function ViewDrawer({ isOpen, onClose, device }) {
  if (!isOpen || !device) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 transition-opacity" onClick={onClose} />
      <div className="fixed inset-y-0 right-0 max-w-md w-full bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out translate-x-0 flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50/50">
          <h2 className="text-xl font-bold text-gray-800">Device Details</h2>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors">
            <MdClose className="text-2xl" />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-bold text-gray-900">{device.deviceName}</h3>
              <p className="text-sm font-medium text-primary mt-1">{device.company}</p>
            </div>
            <StatusBadge status={device.status} />
          </div>

          <div className="bg-gray-50 rounded-xl p-4 border border-gray-100 grid grid-cols-2 gap-y-4 gap-x-2">
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">IP Address</p>
              <p className="text-sm font-medium text-gray-800 mt-1">{device.ipAddress}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Port</p>
              <p className="text-sm font-medium text-gray-800 mt-1">{device.port}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Model</p>
              <p className="text-sm font-medium text-gray-800 mt-1">{device.model}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Serial Number</p>
              <p className="text-sm font-medium text-gray-800 mt-1">{device.serialNumber}</p>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Location</p>
            <p className="text-sm text-gray-800">{device.location}</p>
          </div>

          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Description</p>
            <p className="text-sm text-gray-800 bg-gray-50 p-3 rounded-lg border border-gray-100">{device.description || 'No description provided.'}</p>
          </div>

          <div className="grid grid-cols-2 gap-4 border-t border-gray-100 pt-6">
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Firmware</p>
              <p className="text-sm font-medium text-gray-800 mt-1">{device.firmwareVersion}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Platform</p>
              <p className="text-sm font-medium text-gray-800 mt-1">{device.platform}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Created</p>
              <p className="text-sm font-medium text-gray-800 mt-1">{device.createdDate}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Last Sync</p>
              <p className="text-sm font-medium text-gray-800 mt-1">{device.lastSync}</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
