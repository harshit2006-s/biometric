import { useState, useMemo, useEffect } from 'react';
import { dummyAttendanceLogs } from '../data/attendance';

import AttendanceSummaryCards from '../components/attendance/AttendanceSummaryCards';
import AttendanceFilters from '../components/attendance/AttendanceFilters';
import AttendanceTable from '../components/attendance/AttendanceTable';
import Pagination from '../components/attendance/Pagination';
import AttendanceDrawer from '../components/attendance/AttendanceDrawer';
import ExportButtons from '../components/attendance/ExportButtons';

export default function AttendancePage() {
  const [logs] = useState(dummyAttendanceLogs);
  const [isLoading, setIsLoading] = useState(false);
  
  // Filters State
  const [searchQuery, setSearchQuery] = useState('');
  const [companyFilter, setCompanyFilter] = useState('All');
  const [deviceFilter, setDeviceFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [verificationFilter, setVerificationFilter] = useState('All');
  
  // Date Picker State
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;

  // Drawer State
  const [viewLog, setViewLog] = useState(null);

  // Helper to extract unique values for dropdowns
  const uniqueCompanies = useMemo(() => Array.from(new Set(logs.map(l => l.company))), [logs]);
  const uniqueDevices = useMemo(() => Array.from(new Set(logs.map(l => l.device))), [logs]);

  // Derived state for filtering
  const filteredLogs = useMemo(() => {
    return logs.filter(log => {
      const q = searchQuery.toLowerCase();
      const matchesSearch = 
        log.name.toLowerCase().includes(q) ||
        log.employeeId.toLowerCase().includes(q) ||
        (log.cardNumber && log.cardNumber.toLowerCase().includes(q));
        
      const matchesCompany = companyFilter === 'All' || log.company === companyFilter;
      const matchesDevice = deviceFilter === 'All' || log.device === deviceFilter;
      const matchesType = typeFilter === 'All' || log.type === typeFilter;
      const matchesVerification = verificationFilter === 'All' || log.verificationMode === verificationFilter;
      
      let matchesDate = true;
      if (startDate || endDate) {
        const logDate = new Date(log.timestamp);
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

      return matchesSearch && matchesCompany && matchesDevice && matchesType && matchesVerification && matchesDate;
    });
  }, [logs, searchQuery, companyFilter, deviceFilter, typeFilter, verificationFilter, startDate, endDate]);

  // Derived state for pagination
  const paginatedLogs = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredLogs.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredLogs, currentPage, itemsPerPage]);

  // Reset to page 1 when filters change natively
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, companyFilter, deviceFilter, typeFilter, verificationFilter, startDate, endDate]);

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
    setCompanyFilter('All');
    setDeviceFilter('All');
    setTypeFilter('All');
    setVerificationFilter('All');
    setStartDate(null);
    setEndDate(null);
    setTimeout(() => {
      setIsLoading(false);
    }, 500);
  };

  return (
    <div className="flex flex-col h-full w-full pb-10 relative">
      <div className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Attendance Logs</h1>
          <p className="text-gray-500 mt-1">View, search, filter and export employee attendance records.</p>
        </div>
        
        <ExportButtons data={filteredLogs} />
      </div>

      <AttendanceSummaryCards />

      <div className="bg-white rounded-2xl shadow-sm shadow-gray-200/50 border border-gray-100 flex flex-col flex-1">
        <AttendanceFilters 
          searchQuery={searchQuery} setSearchQuery={setSearchQuery}
          companyFilter={companyFilter} setCompanyFilter={setCompanyFilter}
          deviceFilter={deviceFilter} setDeviceFilter={setDeviceFilter}
          typeFilter={typeFilter} setTypeFilter={setTypeFilter}
          verificationFilter={verificationFilter} setVerificationFilter={setVerificationFilter}
          startDate={startDate} setStartDate={setStartDate}
          endDate={endDate} setEndDate={setEndDate}
          uniqueCompanies={uniqueCompanies} uniqueDevices={uniqueDevices}
          onApply={handleApplyFilters} onReset={handleResetFilters}
        />

        <div className="flex-1">
          <AttendanceTable 
            logs={paginatedLogs}
            onView={setViewLog}
            isLoading={isLoading}
          />
        </div>

        {!isLoading && (
          <Pagination 
            currentPage={currentPage} 
            totalItems={filteredLogs.length} 
            itemsPerPage={itemsPerPage} 
            onPageChange={setCurrentPage} 
          />
        )}
      </div>

      <AttendanceDrawer 
        isOpen={!!viewLog} 
        log={viewLog} 
        onClose={() => setViewLog(null)} 
      />
    </div>
  );
}
