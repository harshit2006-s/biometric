import { useState, useMemo, useEffect } from 'react';
import { MdAdd, MdRefresh, MdFileDownload } from 'react-icons/md';
import { dummyEmployees } from '../data/employees';

import SearchBar from '../components/employees/SearchBar';
import FilterBar from '../components/employees/FilterBar';
import EmployeeTable from '../components/employees/EmployeeTable';
import Pagination from '../components/employees/Pagination';
import EmployeeDrawer from '../components/employees/EmployeeDrawer';
import EmployeeModal from '../components/employees/EmployeeModal';
import DeleteEmployeeModal from '../components/employees/DeleteEmployeeModal';

export default function EmployeesPage() {
  const [employees, setEmployees] = useState(dummyEmployees);
  
  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [companyFilter, setCompanyFilter] = useState('All');
  const [departmentFilter, setDepartmentFilter] = useState('All');
  const [deviceFilter, setDeviceFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Modals & Drawer State
  const [viewEmployee, setViewEmployee] = useState(null);
  const [editEmployee, setEditEmployee] = useState(null); // Passing null opens Add mode if modal is open
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deleteEmployee, setDeleteEmployee] = useState(null);

  // Derived state for filtering
  const filteredEmployees = useMemo(() => {
    return employees.filter(emp => {
      const q = searchQuery.toLowerCase();
      const matchesSearch = 
        emp.name.toLowerCase().includes(q) ||
        emp.employeeId.toLowerCase().includes(q) ||
        emp.department.toLowerCase().includes(q) ||
        emp.cardNumber.toLowerCase().includes(q);
        
      const matchesCompany = companyFilter === 'All' || emp.company === companyFilter;
      const matchesDepartment = departmentFilter === 'All' || emp.department === departmentFilter;
      const matchesDevice = deviceFilter === 'All' || emp.device === deviceFilter;
      const matchesStatus = statusFilter === 'All' || emp.status === statusFilter;

      return matchesSearch && matchesCompany && matchesDepartment && matchesDevice && matchesStatus;
    });
  }, [employees, searchQuery, companyFilter, departmentFilter, deviceFilter, statusFilter]);

  // Derived state for pagination
  const paginatedEmployees = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredEmployees.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredEmployees, currentPage, itemsPerPage]);

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, companyFilter, departmentFilter, deviceFilter, statusFilter]);

  // Handlers
  const handleSaveEmployee = (employeeData) => {
    if (editEmployee) {
      // Edit
      setEmployees(prev => prev.map(e => e.id === employeeData.id ? employeeData : e));
    } else {
      // Add
      setEmployees(prev => [employeeData, ...prev]);
    }
  };

  const handleDeleteConfirm = () => {
    if (deleteEmployee) {
      setEmployees(prev => prev.filter(e => e.id !== deleteEmployee.id));
      setDeleteEmployee(null);
    }
  };

  const handleOpenAddModal = () => {
    setEditEmployee(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (emp) => {
    setEditEmployee(emp);
    setIsModalOpen(true);
  };

  const uniqueCompanies = Array.from(new Set(employees.map(e => e.company)));
  const uniqueDepartments = Array.from(new Set(employees.map(e => e.department)));
  const uniqueDevices = Array.from(new Set(employees.map(e => e.device)));

  return (
    <div className="flex flex-col h-full w-full pb-10 relative">
      <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Employees</h1>
          <p className="text-gray-500 mt-1">View and manage employees synchronized from biometric devices.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <button className="p-2.5 text-gray-500 hover:bg-gray-100 rounded-xl transition-colors border border-transparent hover:border-gray-200">
            <MdRefresh className="text-xl" />
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 text-gray-700 bg-white border border-gray-200 hover:bg-gray-50 font-medium rounded-xl transition-colors">
            <MdFileDownload className="text-xl" />
            Export
          </button>
          <button 
            onClick={handleOpenAddModal}
            className="flex items-center gap-2 px-5 py-2.5 bg-primary hover:bg-blue-700 text-white font-medium rounded-xl transition-colors shadow-sm shadow-primary/30 whitespace-nowrap"
          >
            <MdAdd className="text-xl" />
            Add Employee
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm shadow-gray-200/50 border border-gray-100 flex flex-col flex-1">
        {/* Top Action Bar */}
        <div className="p-4 border-b border-gray-100 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
          
          <div className="flex flex-wrap items-center gap-3 lg:gap-4">
            <FilterBar 
              label="Company" 
              options={uniqueCompanies} 
              value={companyFilter} 
              onChange={setCompanyFilter} 
            />
            <FilterBar 
              label="Department" 
              options={uniqueDepartments} 
              value={departmentFilter} 
              onChange={setDepartmentFilter} 
            />
            <FilterBar 
              label="Device" 
              options={uniqueDevices} 
              value={deviceFilter} 
              onChange={setDeviceFilter} 
            />
            <FilterBar 
              label="Status" 
              options={['Active', 'Inactive', 'Suspended']} 
              value={statusFilter} 
              onChange={setStatusFilter} 
            />
          </div>
        </div>

        {/* Main Table */}
        <div className="flex-1">
          <EmployeeTable 
            employees={paginatedEmployees}
            onView={setViewEmployee}
            onEdit={handleOpenEditModal}
            onDelete={setDeleteEmployee}
            onAdd={handleOpenAddModal}
          />
        </div>

        {/* Pagination */}
        <Pagination 
          currentPage={currentPage} 
          totalItems={filteredEmployees.length} 
          itemsPerPage={itemsPerPage} 
          onPageChange={setCurrentPage} 
        />
      </div>

      {/* Modals & Drawers */}
      <EmployeeDrawer 
        isOpen={!!viewEmployee} 
        employee={viewEmployee} 
        onClose={() => setViewEmployee(null)} 
      />
      
      <EmployeeModal 
        isOpen={isModalOpen}
        employee={editEmployee}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveEmployee}
      />
      
      <DeleteEmployeeModal 
        isOpen={!!deleteEmployee}
        employeeName={deleteEmployee?.name}
        onClose={() => setDeleteEmployee(null)}
        onConfirm={handleDeleteConfirm}
      />
    </div>
  );
}
