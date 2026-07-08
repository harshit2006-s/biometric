import { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MdAdd } from 'react-icons/md';
import { dummyDevices } from '../data/devices';

import SearchBar from '../components/device/SearchBar';
import FilterBar from '../components/device/FilterBar';
import DeviceTable from '../components/device/DeviceTable';
import Pagination from '../components/device/Pagination';
import ViewDrawer from '../components/device/ViewDrawer';
import EditDeviceModal from '../components/device/EditDeviceModal';
import DeleteModal from '../components/device/DeleteModal';

export default function DevicesPage() {
  const [devices, setDevices] = useState(dummyDevices);
  
  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [companyFilter, setCompanyFilter] = useState('All');
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Modals & Drawer State
  const [viewDevice, setViewDevice] = useState(null);
  const [editDevice, setEditDevice] = useState(null);
  const [deleteDevice, setDeleteDevice] = useState(null);

  // Derived state for filtering
  const filteredDevices = useMemo(() => {
    return devices.filter(device => {
      const matchesSearch = 
        device.deviceName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        device.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        device.ipAddress.includes(searchQuery);
        
      const matchesStatus = statusFilter === 'All' || device.status === statusFilter;
      const matchesCompany = companyFilter === 'All' || device.company === companyFilter;

      return matchesSearch && matchesStatus && matchesCompany;
    });
  }, [devices, searchQuery, statusFilter, companyFilter]);

  // Derived state for pagination
  const paginatedDevices = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredDevices.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredDevices, currentPage, itemsPerPage]);

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, statusFilter, companyFilter]);

  // Handlers
  const handleSyncComplete = (id, newSyncTime) => {
    setDevices(prev => prev.map(d => d.id === id ? { ...d, lastSync: newSyncTime } : d));
  };

  const handleEditSave = (updatedDevice) => {
    setDevices(prev => prev.map(d => d.id === updatedDevice.id ? updatedDevice : d));
  };

  const handleDeleteConfirm = () => {
    if (deleteDevice) {
      setDevices(prev => prev.filter(d => d.id !== deleteDevice.id));
      setDeleteDevice(null);
    }
  };

  const uniqueCompanies = Array.from(new Set(devices.map(d => d.company)));

  return (
    <div className="flex flex-col h-full w-full pb-10 relative">
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Devices</h1>
          <p className="text-gray-500 mt-1">Manage all registered biometric attendance devices.</p>
        </div>
        
        <Link 
          to="/add-device"
          className="flex items-center gap-2 px-5 py-2.5 bg-primary hover:bg-blue-700 text-white font-medium rounded-xl transition-colors shadow-sm shadow-primary/30 whitespace-nowrap"
        >
          <MdAdd className="text-xl" />
          Add Device
        </Link>
      </div>

      <div className="bg-white rounded-2xl shadow-sm shadow-gray-200/50 border border-gray-100 flex flex-col flex-1">
        {/* Top Action Bar */}
        <div className="p-4 border-b border-gray-100 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <FilterBar 
              label="Status" 
              options={['Online', 'Offline', 'Maintenance', 'Error']} 
              value={statusFilter} 
              onChange={setStatusFilter} 
            />
            <FilterBar 
              label="Company" 
              options={uniqueCompanies} 
              value={companyFilter} 
              onChange={setCompanyFilter} 
            />
          </div>
        </div>

        {/* Main Table */}
        <div className="flex-1">
          <DeviceTable 
            devices={paginatedDevices}
            onView={setViewDevice}
            onEdit={setEditDevice}
            onDelete={setDeleteDevice}
            onSyncComplete={handleSyncComplete}
          />
        </div>

        {/* Pagination */}
        <Pagination 
          currentPage={currentPage} 
          totalItems={filteredDevices.length} 
          itemsPerPage={itemsPerPage} 
          onPageChange={setCurrentPage} 
        />
      </div>

      {/* Modals & Drawers */}
      <ViewDrawer 
        isOpen={!!viewDevice} 
        device={viewDevice} 
        onClose={() => setViewDevice(null)} 
      />
      
      <EditDeviceModal 
        isOpen={!!editDevice}
        device={editDevice}
        onClose={() => setEditDevice(null)}
        onSave={handleEditSave}
      />
      
      <DeleteModal 
        isOpen={!!deleteDevice}
        deviceName={deleteDevice?.deviceName}
        onClose={() => setDeleteDevice(null)}
        onConfirm={handleDeleteConfirm}
      />
    </div>
  );
}
