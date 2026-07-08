import { useState, useMemo, useEffect } from 'react';
import { dummySyncLogs } from '../data/sync';

import SyncSummaryCards from '../components/sync/SyncSummaryCards';
import SyncCharts from '../components/sync/SyncCharts';
import SyncFilters from '../components/sync/SyncFilters';
import SyncTable from '../components/sync/SyncTable';
import SyncDrawer from '../components/sync/SyncDrawer';
import Pagination from '../components/sync/Pagination';

export default function SyncHistoryPage() {
  const [syncs, setSyncs] = useState(dummySyncLogs);
  const [isLoading, setIsLoading] = useState(false);
  
  // Filters State
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [companyFilter, setCompanyFilter] = useState('All');
  const [deviceFilter, setDeviceFilter] = useState('All');
  
  // Date Picker State
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;

  // Drawer State
  const [viewSync, setViewSync] = useState(null);

  // Helper to extract unique values for dropdowns
  const uniqueCompanies = useMemo(() => Array.from(new Set(syncs.map(s => s.company))), [syncs]);
  const uniqueDevices = useMemo(() => Array.from(new Set(syncs.map(s => s.deviceName))), [syncs]);

  // Derived state for filtering
  const filteredSyncs = useMemo(() => {
    return syncs.filter(sync => {
      const q = searchQuery.toLowerCase();
      const matchesSearch = 
        sync.deviceName.toLowerCase().includes(q) ||
        sync.company.toLowerCase().includes(q) ||
        sync.ipAddress.toLowerCase().includes(q);
        
      const matchesStatus = statusFilter === 'All' || sync.status === statusFilter;
      const matchesCompany = companyFilter === 'All' || sync.company === companyFilter;
      const matchesDevice = deviceFilter === 'All' || sync.deviceName === deviceFilter;
      
      let matchesDate = true;
      if (startDate || endDate) {
        const logDate = new Date(sync.timestamp);
        logDate.setHours(0,0,0,0);
        
        if (startDate) {
          const s = new Date(startDate);
          s.setHours(0,0,0,0);
          if (logDate < s) matchesDate = false;
        }
        if (endDate) {
          const e = new Date(endDate);
          e.setHours(23,59,59,999);
          if (logDate > e) matchesDate = false;
        }
      }

      return matchesSearch && matchesStatus && matchesCompany && matchesDevice && matchesDate;
    });
  }, [syncs, searchQuery, statusFilter, companyFilter, deviceFilter, startDate, endDate]);

  // Derived state for pagination
  const paginatedSyncs = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredSyncs.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredSyncs, currentPage, itemsPerPage]);

  // Reset to page 1 when filters change natively
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, statusFilter, companyFilter, deviceFilter, startDate, endDate]);

  const handleApplyFilters = () => {
    setIsLoading(true);
    // Simulate network delay for filter application
    setTimeout(() => {
      setIsLoading(false);
    }, 800);
  };

  const handleResetFilters = () => {
    setIsLoading(true);
    setSearchQuery('');
    setStatusFilter('All');
    setCompanyFilter('All');
    setDeviceFilter('All');
    setStartDate(null);
    setEndDate(null);
    setTimeout(() => {
      setIsLoading(false);
    }, 500);
  };

  const handleRetryResult = (syncId, resultUpdates) => {
    setSyncs(prevSyncs => 
      prevSyncs.map(sync => 
        sync.id === syncId 
          ? { ...sync, ...resultUpdates } 
          : sync
      )
    );
    // If the currently viewed sync was updated, update the drawer view as well
    if (viewSync && viewSync.id === syncId) {
      setViewSync(prev => ({ ...prev, ...resultUpdates }));
    }
  };

  return (
    <div className="flex flex-col h-full w-full pb-10 relative">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Sync History</h1>
        <p className="text-gray-500 mt-1">Monitor every synchronization attempt made by biometric devices.</p>
      </div>

      <SyncSummaryCards />
      <SyncCharts />

      <div className="bg-white rounded-2xl shadow-sm shadow-gray-200/50 border border-gray-100 flex flex-col flex-1">
        <SyncFilters 
          searchQuery={searchQuery} setSearchQuery={setSearchQuery}
          statusFilter={statusFilter} setStatusFilter={setStatusFilter}
          companyFilter={companyFilter} setCompanyFilter={setCompanyFilter}
          deviceFilter={deviceFilter} setDeviceFilter={setDeviceFilter}
          startDate={startDate} setStartDate={setStartDate}
          endDate={endDate} setEndDate={setEndDate}
          uniqueCompanies={uniqueCompanies} uniqueDevices={uniqueDevices}
          onApply={handleApplyFilters} onReset={handleResetFilters}
        />

        <div className="flex-1">
          <SyncTable 
            syncs={paginatedSyncs}
            onView={setViewSync}
            onRetryResult={handleRetryResult}
            isLoading={isLoading}
          />
        </div>

        {!isLoading && (
          <Pagination 
            currentPage={currentPage} 
            totalItems={filteredSyncs.length} 
            itemsPerPage={itemsPerPage} 
            onPageChange={setCurrentPage} 
          />
        )}
      </div>

      <SyncDrawer 
        isOpen={!!viewSync} 
        sync={viewSync} 
        onClose={() => setViewSync(null)} 
      />
    </div>
  );
}
