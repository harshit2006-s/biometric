import EmployeeRow from './EmployeeRow';
import EmptyState from '../common/EmptyState';
import { MdPeople } from 'react-icons/md';

export default function EmployeeTable({ employees, onView, onEdit, onDelete, onAdd }) {
  if (employees.length === 0) {
    return (
      <EmptyState 
        icon={MdPeople}
        title="No employees found"
        description="There are currently no employees matching your search criteria."
        action={
          <button 
            onClick={onAdd}
            className="px-6 py-2.5 bg-primary hover:bg-blue-700 text-white font-medium rounded-xl transition-colors shadow-sm shadow-primary/30 focus-visible:ring-2 focus-visible:ring-primary/50 outline-none"
          >
            Add Employee
          </button>
        }
      />
    );
  }

  return (
    <div className="overflow-x-auto bg-white rounded-t-2xl">
      <table className="w-full text-left border-collapse whitespace-nowrap">
        <thead>
          <tr className="border-b border-gray-100 text-sm font-semibold text-gray-500 bg-gray-50/50">
            <th className="py-4 px-4 font-semibold text-gray-600">Photo</th>
            <th className="py-4 px-4 font-semibold text-gray-600">Employee</th>
            <th className="py-4 px-4 font-semibold text-gray-600">ID</th>
            <th className="py-4 px-4 font-semibold text-gray-600">Department</th>
            <th className="py-4 px-4 font-semibold text-gray-600">Designation</th>
            <th className="py-4 px-4 font-semibold text-gray-600">Device</th>
            <th className="py-4 px-4 font-semibold text-gray-600">Card Number</th>
            <th className="py-4 px-4 font-semibold text-gray-600">Mobile</th>
            <th className="py-4 px-4 font-semibold text-gray-600">Status</th>
            <th className="py-4 px-4 font-semibold text-gray-600">Last Attendance</th>
            <th className="py-4 px-4 font-semibold text-gray-600">Actions</th>
          </tr>
        </thead>
        <tbody className="text-sm">
          {employees.map((emp) => (
            <EmployeeRow 
              key={emp.id} 
              employee={emp} 
              onView={onView}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
