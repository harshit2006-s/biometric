import { MdSearch, MdFilterList, MdRefresh } from 'react-icons/md';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";

export default function AttendanceFilters({ 
  searchQuery, setSearchQuery,
  companyFilter, setCompanyFilter,
  deviceFilter, setDeviceFilter,
  typeFilter, setTypeFilter,
  verificationFilter, setVerificationFilter,
  startDate, setStartDate,
  endDate, setEndDate,
  uniqueCompanies, uniqueDevices,
  onApply, onReset
}) {
  return (
    <div className="p-4 border-b border-gray-100 space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative w-full md:w-96">
          <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xl" />
          <input 
            type="text" 
            placeholder="Search Name, ID, or Card..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
          />
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={onReset}
            className="flex items-center gap-2 px-4 py-2 text-gray-600 bg-gray-50 border border-gray-200 hover:bg-gray-100 font-medium rounded-lg transition-colors text-sm"
          >
            <MdRefresh />
            Reset
          </button>
          <button 
            onClick={onApply}
            className="flex items-center gap-2 px-5 py-2 bg-primary hover:bg-blue-700 text-white font-medium rounded-lg transition-colors shadow-sm shadow-primary/30 text-sm"
          >
            <MdFilterList />
            Apply Filters
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <select 
          value={companyFilter}
          onChange={(e) => setCompanyFilter(e.target.value)}
          className="bg-white border border-gray-200 text-gray-700 text-sm rounded-lg focus:ring-primary focus:border-primary p-2 outline-none cursor-pointer w-[140px]"
        >
          <option value="All">All Companies</option>
          {uniqueCompanies.map(c => <option key={c} value={c}>{c}</option>)}
        </select>

        <select 
          value={deviceFilter}
          onChange={(e) => setDeviceFilter(e.target.value)}
          className="bg-white border border-gray-200 text-gray-700 text-sm rounded-lg focus:ring-primary focus:border-primary p-2 outline-none cursor-pointer w-[140px]"
        >
          <option value="All">All Devices</option>
          {uniqueDevices.map(d => <option key={d} value={d}>{d}</option>)}
        </select>

        <select 
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="bg-white border border-gray-200 text-gray-700 text-sm rounded-lg focus:ring-primary focus:border-primary p-2 outline-none cursor-pointer w-[140px]"
        >
          <option value="All">All Types</option>
          <option value="IN">IN</option>
          <option value="OUT">OUT</option>
          <option value="Break In">Break In</option>
          <option value="Break Out">Break Out</option>
        </select>

        <select 
          value={verificationFilter}
          onChange={(e) => setVerificationFilter(e.target.value)}
          className="bg-white border border-gray-200 text-gray-700 text-sm rounded-lg focus:ring-primary focus:border-primary p-2 outline-none cursor-pointer w-[140px]"
        >
          <option value="All">All Verification</option>
          <option value="Fingerprint">Fingerprint</option>
          <option value="Face">Face</option>
          <option value="Card">Card</option>
          <option value="Password">Password</option>
        </select>

        <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg p-1 px-2 text-sm z-20">
          <DatePicker
            selected={startDate}
            onChange={(date) => setStartDate(date)}
            selectsStart
            startDate={startDate}
            endDate={endDate}
            placeholderText="Start Date"
            className="w-24 outline-none text-center cursor-pointer text-gray-700 bg-transparent"
          />
          <span className="text-gray-300">-</span>
          <DatePicker
            selected={endDate}
            onChange={(date) => setEndDate(date)}
            selectsEnd
            startDate={startDate}
            endDate={endDate}
            minDate={startDate}
            placeholderText="End Date"
            className="w-24 outline-none text-center cursor-pointer text-gray-700 bg-transparent"
          />
        </div>
      </div>
    </div>
  );
}
