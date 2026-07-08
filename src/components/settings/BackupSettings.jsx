import SettingsCard from './SettingsCard';
import { MdBackup, MdRestore, MdDownload, MdDeleteOutline } from 'react-icons/md';
import toast from 'react-hot-toast';

export default function BackupSettings() {
  const dummyBackups = [
    { id: 1, date: 'Oct 24, 2026', time: '02:00 AM', size: '14.2 MB', type: 'Automated' },
    { id: 2, date: 'Oct 17, 2026', time: '02:00 AM', size: '13.8 MB', type: 'Automated' },
    { id: 3, date: 'Oct 12, 2026', time: '11:45 AM', size: '13.5 MB', type: 'Manual' },
  ];

  return (
    <div className="space-y-6">
      <SettingsCard 
        title="Database Backup" 
        description="Securely backup your entire employee and attendance database."
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="p-5 border border-gray-200 rounded-xl hover:border-primary/50 transition-colors bg-white flex flex-col items-start h-full">
            <div className="w-10 h-10 bg-purple-50 text-purple-600 rounded-lg flex items-center justify-center mb-4">
              <MdBackup className="text-xl" />
            </div>
            <h4 className="font-bold text-gray-800 mb-1">Create Manual Backup</h4>
            <p className="text-sm text-gray-500 mb-6 flex-1">Instantly create a snapshot of your current database.</p>
            <button 
              onClick={() => toast.success('Backup process initiated')}
              className="px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors"
            >
              Start Backup
            </button>
          </div>

          <div className="p-5 border border-gray-200 rounded-xl hover:border-primary/50 transition-colors bg-white flex flex-col items-start h-full">
            <div className="w-10 h-10 bg-orange-50 text-orange-600 rounded-lg flex items-center justify-center mb-4">
              <MdRestore className="text-xl" />
            </div>
            <h4 className="font-bold text-gray-800 mb-1">Restore from File</h4>
            <p className="text-sm text-gray-500 mb-6 flex-1">Upload a `.bak` or `.sql` file to restore a previous state.</p>
            <button 
              onClick={() => toast.success('File browser opened')}
              className="px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors"
            >
              Upload Backup
            </button>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-bold text-gray-800 mb-4 uppercase tracking-wider">Recent Backups</h4>
          <div className="border border-gray-100 rounded-xl overflow-hidden">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50/50 text-gray-500 border-b border-gray-100">
                <tr>
                  <th className="px-4 py-3 font-medium">Date & Time</th>
                  <th className="px-4 py-3 font-medium">Type</th>
                  <th className="px-4 py-3 font-medium">Size</th>
                  <th className="px-4 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {dummyBackups.map(backup => (
                  <tr key={backup.id} className="hover:bg-gray-50/50">
                    <td className="px-4 py-3">
                      <div className="font-medium text-gray-800">{backup.date}</div>
                      <div className="text-xs text-gray-500">{backup.time}</div>
                    </td>
                    <td className="px-4 py-3 text-gray-600">{backup.type}</td>
                    <td className="px-4 py-3 text-gray-600">{backup.size}</td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors" title="Download">
                          <MdDownload className="text-lg" />
                        </button>
                        <button className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors" title="Delete">
                          <MdDeleteOutline className="text-lg" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </SettingsCard>
    </div>
  );
}
