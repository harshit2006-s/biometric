import { MdWarning } from 'react-icons/md';

export default function DeleteEmployeeModal({ isOpen, onClose, onConfirm, employeeName }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity" onClick={onClose} />
      
      <div className="relative bg-white rounded-2xl shadow-xl p-6 max-w-sm w-full text-center transform transition-all animate-in fade-in zoom-in duration-200">
        <div className="w-14 h-14 bg-red-100 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
          <MdWarning className="text-3xl" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">Delete Employee?</h3>
        <p className="text-gray-500 text-sm mb-6">
          Are you sure you want to delete <span className="font-semibold text-gray-700">{employeeName}</span>? All their biometric data will be removed.
        </p>
        
        <div className="flex gap-3 w-full">
          <button 
            onClick={onClose}
            className="flex-1 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium rounded-xl transition-colors"
          >
            Cancel
          </button>
          <button 
            onClick={onConfirm}
            className="flex-1 py-2.5 bg-red-600 hover:bg-red-700 text-white font-medium rounded-xl transition-colors shadow-sm shadow-red-600/30"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
