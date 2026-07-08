import { MdCheckCircle } from 'react-icons/md';
import { useNavigate } from 'react-router-dom';

export default function SuccessModal({ isOpen, onClose }) {
  const navigate = useNavigate();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity" onClick={onClose} />
      
      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-xl p-8 max-w-sm w-full text-center transform transition-all">
        <div className="w-16 h-16 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
          <MdCheckCircle className="text-4xl" />
        </div>
        <h3 className="text-xl font-bold text-gray-800 mb-2">Device Registered Successfully</h3>
        <p className="text-gray-500 text-sm mb-8">Your biometric device has been added successfully and is ready to sync.</p>
        
        <div className="flex flex-col gap-3">
          <button 
            onClick={onClose}
            className="w-full py-2.5 bg-primary hover:bg-blue-700 text-white font-medium rounded-xl transition-colors shadow-sm shadow-primary/30"
          >
            Add Another Device
          </button>
          <button 
            onClick={() => {
              onClose();
              navigate('/devices');
            }}
            className="w-full py-2.5 bg-gray-50 hover:bg-gray-100 text-gray-700 font-medium rounded-xl transition-colors border border-gray-200"
          >
            View Devices
          </button>
        </div>
      </div>
    </div>
  );
}
