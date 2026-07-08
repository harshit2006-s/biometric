import { MdFileDownload } from 'react-icons/md';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';

export default function ExportButtons({ data }) {
  
  const prepareDataForExport = () => {
    return data.map(log => ({
      'Employee ID': log.employeeId,
      'Name': log.name,
      'Company': log.company,
      'Department': log.department,
      'Device': log.device,
      'Punch Date': log.punchDate,
      'Punch Time': log.punchTime,
      'Type': log.type,
      'Verification Mode': log.verificationMode,
      'Status': log.status,
      'Working Hours': log.workingHours
    }));
  };

  const handleExportCSV = () => {
    const exportData = prepareDataForExport();
    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const csvOutput = XLSX.utils.sheet_to_csv(worksheet);
    const blob = new Blob([csvOutput], { type: 'text/csv;charset=utf-8;' });
    saveAs(blob, 'attendance_logs.csv');
  };

  const handleExportExcel = () => {
    const exportData = prepareDataForExport();
    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Attendance Logs');
    const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
    const blob = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8' });
    saveAs(blob, 'attendance_logs.xlsx');
  };

  return (
    <div className="flex items-center gap-2">
      <button 
        onClick={handleExportCSV}
        className="flex items-center gap-2 px-4 py-2.5 text-gray-700 bg-white border border-gray-200 hover:bg-gray-50 font-medium rounded-xl transition-colors text-sm"
      >
        <MdFileDownload className="text-lg" />
        CSV
      </button>
      <button 
        onClick={handleExportExcel}
        className="flex items-center gap-2 px-4 py-2.5 text-green-700 bg-green-50 border border-green-200 hover:bg-green-100 font-medium rounded-xl transition-colors text-sm"
      >
        <MdFileDownload className="text-lg" />
        Excel
      </button>
    </div>
  );
}
