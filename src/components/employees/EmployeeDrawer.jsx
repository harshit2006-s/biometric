import { MdClose, MdPhone, MdEmail, MdLocationOn, MdFingerprint, MdFace, MdWork } from 'react-icons/md';
import StatusBadge from './StatusBadge';

export default function EmployeeDrawer({ isOpen, onClose, employee }) {
  if (!isOpen || !employee) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 transition-opacity" onClick={onClose} />
      <div className="fixed inset-y-0 right-0 max-w-md w-full bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50/50">
          <h2 className="text-xl font-bold text-gray-800">Employee Profile</h2>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors">
            <MdClose className="text-2xl" />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="flex flex-col items-center text-center">
            <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-gray-50 shadow-sm mb-4">
              <img src={employee.photo} alt={employee.name} className="w-full h-full object-cover" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">{employee.name}</h3>
            <p className="text-sm font-medium text-gray-500 mt-1">{employee.designation}</p>
            <div className="mt-3">
              <StatusBadge status={employee.status} />
            </div>
          </div>

          <div className="bg-gray-50 rounded-xl p-5 border border-gray-100 space-y-4">
            <div className="flex items-center gap-3">
              <MdWork className="text-gray-400 text-lg" />
              <div>
                <p className="text-xs font-semibold text-gray-500">Employee ID & Dept</p>
                <p className="text-sm font-medium text-gray-800">{employee.employeeId} • {employee.department}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <MdEmail className="text-gray-400 text-lg" />
              <div>
                <p className="text-xs font-semibold text-gray-500">Email Address</p>
                <p className="text-sm font-medium text-gray-800">{employee.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <MdPhone className="text-gray-400 text-lg" />
              <div>
                <p className="text-xs font-semibold text-gray-500">Mobile Number</p>
                <p className="text-sm font-medium text-gray-800">{employee.mobile}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <MdLocationOn className="text-gray-400 text-lg" />
              <div>
                <p className="text-xs font-semibold text-gray-500">Address</p>
                <p className="text-sm font-medium text-gray-800">{employee.address}</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm shadow-gray-100/50 flex flex-col items-center text-center">
              <MdFingerprint className="text-primary text-2xl mb-2" />
              <p className="text-xl font-bold text-gray-800">{employee.fingerprintCount}</p>
              <p className="text-xs font-medium text-gray-500 mt-1">Fingerprints</p>
            </div>
            <div className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm shadow-gray-100/50 flex flex-col items-center text-center">
              <MdFace className={`text-2xl mb-2 ${employee.faceRegistered ? 'text-green-500' : 'text-gray-300'}`} />
              <p className="text-sm font-bold text-gray-800">{employee.faceRegistered ? 'Registered' : 'None'}</p>
              <p className="text-xs font-medium text-gray-500 mt-1">Face ID</p>
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-gray-100">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Card Number</p>
                <p className="text-sm font-medium text-gray-800 mt-1">{employee.cardNumber}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Assigned Device</p>
                <p className="text-sm font-medium text-gray-800 mt-1">{employee.device}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Joining Date</p>
                <p className="text-sm font-medium text-gray-800 mt-1">{employee.joiningDate}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Last Attendance</p>
                <p className="text-sm font-medium text-gray-800 mt-1">{employee.lastAttendance}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
