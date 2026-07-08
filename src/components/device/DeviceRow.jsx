import { useState } from 'react';
import { MdVisibility, MdEdit, MdSync, MdDelete } from 'react-icons/md';
import { AiOutlineLoading3Quarters } from 'react-icons/ai';
import StatusBadge from './StatusBadge';

export default function DeviceRow({ device, onView, onEdit, onDelete, onSyncComplete }) {
  const [isSyncing, setIsSyncing] = useState(false);

  const handleSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      const outcomes = [
        'Sync Successful',
        'Device Offline',
        'Connection Timeout',
        'Not ZK Protocol Compatible'
      ];
      const result = outcomes[Math.floor(Math.random() * outcomes.length)];
      
      const newSyncTime = result === 'Sync Successful' ? new Date().toLocaleString() : device.lastSync;
      
      alert(`${device.deviceName}: ${result}`);
      
      onSyncComplete(device.id, newSyncTime);
      setIsSyncing(false);
    }, 2000);
  };

  return (
    <tr className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
      <td className="py-3 px-4 font-medium text-gray-800">{device.deviceName}</td>
      <td className="py-3 px-4 text-gray-600">{device.company}</td>
      <td className="py-3 px-4 text-gray-600">{device.model}</td>
      <td className="py-3 px-4 text-gray-600">{device.ipAddress}</td>
      <td className="py-3 px-4 text-gray-600">{device.port}</td>
      <td className="py-3 px-4 text-gray-600">{device.serialNumber}</td>
      <td className="py-3 px-4 text-gray-600">{device.location}</td>
      <td className="py-3 px-4">
        <StatusBadge status={device.status} />
      </td>
      <td className="py-3 px-4 text-gray-600 whitespace-nowrap text-sm">{device.lastSync}</td>
      <td className="py-3 px-4">
        <div className="flex items-center gap-2">
          <button 
            onClick={() => onView(device)}
            className="p-1.5 text-gray-400 hover:text-primary hover:bg-primary/10 rounded-lg transition-colors group relative outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
          >
            <MdVisibility className="text-lg" />
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 pointer-events-none group-hover:opacity-100 whitespace-nowrap transition-opacity z-10">
              View
            </div>
          </button>
          
          <button 
            onClick={() => onEdit(device)}
            className="p-1.5 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors group relative outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
          >
            <MdEdit className="text-lg" />
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 pointer-events-none group-hover:opacity-100 whitespace-nowrap transition-opacity z-10">
              Edit
            </div>
          </button>
          
          <button 
            onClick={handleSync}
            disabled={isSyncing}
            className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors group relative disabled:opacity-50 disabled:hover:bg-transparent outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
          >
            {isSyncing ? (
              <AiOutlineLoading3Quarters className="text-lg animate-spin" />
            ) : (
              <MdSync className="text-lg" />
            )}
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 pointer-events-none group-hover:opacity-100 whitespace-nowrap transition-opacity z-10">
              Sync Now
            </div>
          </button>

          <button 
            onClick={() => onDelete(device)}
            className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors group relative outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
          >
            <MdDelete className="text-lg" />
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 pointer-events-none group-hover:opacity-100 whitespace-nowrap transition-opacity z-10">
              Delete
            </div>
          </button>
        </div>
      </td>
    </tr>
  );
}
