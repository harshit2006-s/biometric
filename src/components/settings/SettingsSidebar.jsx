import { MdSettings, MdBusiness, MdDeviceHub, MdNotifications, MdColorLens, MdImportExport, MdBackup, MdInfo } from 'react-icons/md';

const TABS = [
  { id: 'general', label: 'General', icon: MdSettings },
  { id: 'company', label: 'Company', icon: MdBusiness },
  { id: 'device', label: 'Device Defaults', icon: MdDeviceHub },
  { id: 'notifications', label: 'Notifications', icon: MdNotifications },
  { id: 'appearance', label: 'Appearance', icon: MdColorLens },
  { id: 'import-export', label: 'Import & Export', icon: MdImportExport },
  { id: 'backup', label: 'Backup', icon: MdBackup },
  { id: 'about', label: 'About', icon: MdInfo },
];

export default function SettingsSidebar({ activeTab, onTabChange }) {
  return (
    <div className="w-full md:w-64 shrink-0">
      <nav className="flex flex-col gap-1">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                isActive 
                  ? 'bg-primary text-white shadow-md shadow-primary/20' 
                  : 'text-gray-600 hover:bg-gray-100/80 hover:text-gray-900'
              }`}
            >
              <Icon className="text-lg" />
              {tab.label}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
