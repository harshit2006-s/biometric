import SettingsCard from './SettingsCard';
import { MdDownload, MdUpload } from 'react-icons/md';
import toast from 'react-hot-toast';

export default function ImportExport() {
  const handleAction = (msg) => {
    toast.success(msg);
  };

  return (
    <div className="space-y-6">
      <SettingsCard 
        title="Configuration Management" 
        description="Migrate settings between instances or backup your configuration."
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          <div className="p-5 border border-gray-200 rounded-xl hover:border-primary/50 transition-colors bg-white flex flex-col items-start h-full">
            <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center mb-4">
              <MdDownload className="text-xl" />
            </div>
            <h4 className="font-bold text-gray-800 mb-1">Export Settings</h4>
            <p className="text-sm text-gray-500 mb-6 flex-1">Download your current configuration as a JSON file to transfer to another instance.</p>
            <button 
              onClick={() => handleAction('Configuration exported successfully')}
              className="px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors"
            >
              Export JSON
            </button>
          </div>

          <div className="p-5 border border-gray-200 rounded-xl hover:border-primary/50 transition-colors bg-white flex flex-col items-start h-full">
            <div className="w-10 h-10 bg-green-50 text-green-600 rounded-lg flex items-center justify-center mb-4">
              <MdUpload className="text-xl" />
            </div>
            <h4 className="font-bold text-gray-800 mb-1">Import Settings</h4>
            <p className="text-sm text-gray-500 mb-6 flex-1">Upload a previously exported configuration JSON file to apply settings immediately.</p>
            <button 
              onClick={() => handleAction('File browser opened')}
              className="px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors"
            >
              Select File
            </button>
          </div>

        </div>
      </SettingsCard>

      <SettingsCard 
        title="Danger Zone" 
      >
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-4 border border-red-100 bg-red-50/50 rounded-xl">
          <div>
            <h4 className="font-bold text-red-700 mb-1">Factory Reset</h4>
            <p className="text-sm text-red-600/80">Permanently restore all settings to their default values. This cannot be undone.</p>
          </div>
          <button 
            onClick={() => toast.error('This is a simulated dangerous action')}
            className="shrink-0 px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-lg hover:bg-red-700 transition-colors shadow-sm shadow-red-200"
          >
            Reset to Defaults
          </button>
        </div>
      </SettingsCard>
    </div>
  );
}
