import { MdClose, MdNetworkCheck, MdSettingsSystemDaydream, MdUpdate, MdWarning } from 'react-icons/md';
import StatusBadge from './StatusBadge';

export default function SyncDrawer({ isOpen, onClose, sync }) {
  if (!isOpen || !sync) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 transition-opacity" onClick={onClose} />
      <div className="fixed inset-y-0 right-0 max-w-md w-full bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50/50">
          <h2 className="text-xl font-bold text-gray-800">Sync Details</h2>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors">
            <MdClose className="text-2xl" />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          <div className="text-center pb-6 border-b border-gray-100">
            <h3 className="text-2xl font-bold text-gray-900">{sync.deviceName}</h3>
            <p className="text-sm font-medium text-gray-500 mt-1">{sync.company}</p>
            <div className="mt-4 flex justify-center">
              <StatusBadge status={sync.status} />
            </div>
          </div>

          <div className="bg-gray-50 rounded-xl p-5 border border-gray-100 space-y-4">
            <div className="flex items-center gap-3">
              <MdNetworkCheck className="text-gray-400 text-lg" />
              <div>
                <p className="text-xs font-semibold text-gray-500">Network Details</p>
                <p className="text-sm font-medium text-gray-800">IP: {sync.ipAddress} • Port: {sync.port}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <MdSettingsSystemDaydream className="text-gray-400 text-lg" />
              <div>
                <p className="text-xs font-semibold text-gray-500">Hardware & Platform</p>
                <p className="text-sm font-medium text-gray-800">{sync.model} • {sync.platform}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <MdUpdate className="text-gray-400 text-lg" />
              <div>
                <p className="text-xs font-semibold text-gray-500">Firmware Version</p>
                <p className="text-sm font-medium text-gray-800">{sync.firmware}</p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold text-gray-800 mb-3 uppercase tracking-wider">Sync Metrics</h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm shadow-gray-100/50">
                <p className="text-xs font-semibold text-gray-500 mb-1">Started At</p>
                <p className="text-sm font-bold text-gray-800">{sync.startedAt}</p>
              </div>
              <div className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm shadow-gray-100/50">
                <p className="text-xs font-semibold text-gray-500 mb-1">Finished At</p>
                <p className="text-sm font-bold text-gray-800">{sync.finishedAt}</p>
              </div>
              <div className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm shadow-gray-100/50">
                <p className="text-xs font-semibold text-gray-500 mb-1">Duration</p>
                <p className="text-sm font-bold text-gray-800">{sync.duration}</p>
              </div>
              <div className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm shadow-gray-100/50">
                <p className="text-xs font-semibold text-gray-500 mb-1">Rows P/I</p>
                <p className="text-sm font-bold text-gray-800">
                  <span className="text-green-600">{sync.recordsPulled}</span> / <span className="text-blue-600">{sync.recordsInserted}</span>
                </p>
              </div>
            </div>
          </div>

          {sync.errorMessage && (
            <div className="bg-red-50 border border-red-100 rounded-xl p-5">
              <div className="flex items-center gap-2 text-red-700 font-bold mb-2">
                <MdWarning className="text-xl" />
                Error Details
              </div>
              <p className="text-sm text-red-600 font-medium font-mono">{sync.errorMessage}</p>
            </div>
          )}
          
          <div className="pt-4 border-t border-gray-100">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Last Successful Sync</p>
            <p className="text-sm font-medium text-gray-800 mt-1">{sync.lastSuccessfulSync}</p>
          </div>

        </div>
      </div>
    </>
  );
}
