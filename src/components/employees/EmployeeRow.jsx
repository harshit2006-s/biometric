import { MdVisibility, MdEdit, MdDelete } from 'react-icons/md';
import StatusBadge from './StatusBadge';

export default function EmployeeRow({ employee, onView, onEdit, onDelete }) {
  return (
    <tr className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
      <td className="py-3 px-4">
        <div className="w-10 h-10 rounded-full overflow-hidden border border-gray-200">
          <img src={employee.photo} alt={employee.name} className="w-full h-full object-cover" />
        </div>
      </td>
      <td className="py-3 px-4">
        <div className="font-medium text-gray-800">{employee.name}</div>
        <div className="text-xs text-gray-500 mt-0.5">{employee.email}</div>
      </td>
      <td className="py-3 px-4 text-gray-600 font-medium">{employee.employeeId}</td>
      <td className="py-3 px-4 text-gray-600">{employee.department}</td>
      <td className="py-3 px-4 text-gray-600">{employee.designation}</td>
      <td className="py-3 px-4 text-gray-600">{employee.device}</td>
      <td className="py-3 px-4 text-gray-600">{employee.cardNumber}</td>
      <td className="py-3 px-4 text-gray-600">{employee.mobile}</td>
      <td className="py-3 px-4">
        <StatusBadge status={employee.status} />
      </td>
      <td className="py-3 px-4 text-gray-600 whitespace-nowrap text-sm">{employee.lastAttendance}</td>
      <td className="py-3 px-4">
        <div className="flex items-center gap-2">
          <button 
            onClick={() => onView(employee)}
            className="p-1.5 text-gray-400 hover:text-primary hover:bg-primary/10 rounded-lg transition-colors group relative outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
          >
            <MdVisibility className="text-lg" />
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 pointer-events-none group-hover:opacity-100 whitespace-nowrap transition-opacity z-10">
              View
            </div>
          </button>
          
          <button 
            onClick={() => onEdit(employee)}
            className="p-1.5 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors group relative outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
          >
            <MdEdit className="text-lg" />
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 pointer-events-none group-hover:opacity-100 whitespace-nowrap transition-opacity z-10">
              Edit
            </div>
          </button>

          <button 
            onClick={() => onDelete(employee)}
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
