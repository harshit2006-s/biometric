import { MdClose, MdBusiness, MdDeviceHub, MdSchedule } from 'react-icons/md';
import { StatusBadge, TypeBadge, VerificationBadge } from './AttendanceBadges';

export default function AttendanceDrawer({ isOpen, onClose, log }) {
  if (!isOpen || !log) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 transition-opacity" onClick={onClose} />
      <div className="fixed inset-y-0 right-0 max-w-md w-full bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50/50">
          <h2 className="text-xl font-bold text-gray-800">Punch Details</h2>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors">
            <MdClose className="text-2xl" />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="flex items-center gap-4 border-b border-gray-100 pb-6">
            <div className="w-16 h-16 rounded-full overflow-hidden border border-gray-200 shrink-0">
              <img src={log.photo} alt={log.name} className="w-full h-full object-cover" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">{log.name}</h3>
              <p className="text-sm font-medium text-gray-500 mt-1">{log.employeeId}</p>
            </div>
          </div>

          <div className="bg-gray-50 rounded-xl p-5 border border-gray-100 space-y-4">
            <div className="flex items-center gap-3">
              <MdBusiness className="text-gray-400 text-lg" />
              <div>
                <p className="text-xs font-semibold text-gray-500">Company & Dept</p>
                <p className="text-sm font-medium text-gray-800">{log.company} • {log.department}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <MdDeviceHub className="text-gray-400 text-lg" />
              <div>
                <p className="text-xs font-semibold text-gray-500">Device Location</p>
                <p className="text-sm font-medium text-gray-800">{log.device}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <MdSchedule className="text-gray-400 text-lg" />
              <div>
                <p className="text-xs font-semibold text-gray-500">Working Hours (For Day)</p>
                <p className="text-sm font-medium text-gray-800">{log.workingHours}</p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold text-gray-800 mb-3 uppercase tracking-wider">Log Properties</h4>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs font-semibold text-gray-500 mb-1">Status</p>
                <StatusBadge status={log.status} />
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-500 mb-1">Punch Type</p>
                <TypeBadge type={log.type} />
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-500 mb-1">Verification</p>
                <VerificationBadge mode={log.verificationMode} />
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-500 mb-1">Remarks</p>
                <p className="text-sm font-medium text-gray-800">{log.remarks}</p>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-100">
            <h4 className="text-sm font-bold text-gray-800 mb-4 uppercase tracking-wider">Simulated Punch History</h4>
            <div className="relative border-l-2 border-gray-200 ml-3 space-y-6">
              
              <div className="relative pl-6">
                <div className="absolute w-3 h-3 bg-green-500 rounded-full -left-[7px] top-1.5 ring-4 ring-white"></div>
                <p className="text-sm font-bold text-gray-800">09:00 AM</p>
                <p className="text-xs text-gray-500">IN (Main Gate Device)</p>
              </div>
              
              <div className="relative pl-6">
                <div className="absolute w-3 h-3 bg-blue-500 rounded-full -left-[7px] top-1.5 ring-4 ring-white"></div>
                <p className="text-sm font-bold text-gray-800">01:00 PM</p>
                <p className="text-xs text-gray-500">Break Out (Cafeteria Device)</p>
              </div>

              <div className="relative pl-6">
                <div className="absolute w-3 h-3 bg-blue-500 rounded-full -left-[7px] top-1.5 ring-4 ring-white"></div>
                <p className="text-sm font-bold text-gray-800">01:45 PM</p>
                <p className="text-xs text-gray-500">Break In (Cafeteria Device)</p>
              </div>

              <div className="relative pl-6">
                <div className={`absolute w-3 h-3 rounded-full -left-[7px] top-1.5 ring-4 ring-white ${log.type === 'OUT' ? 'bg-red-500' : 'bg-gray-300'}`}></div>
                <p className={`text-sm font-bold ${log.type === 'OUT' ? 'text-gray-800' : 'text-gray-400'}`}>06:00 PM</p>
                <p className="text-xs text-gray-500">OUT (Expected)</p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </>
  );
}
