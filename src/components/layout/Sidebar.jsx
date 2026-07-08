import { Link } from 'react-router-dom';
import { 
  MdDashboard, 
  MdDevices, 
  MdAddCircleOutline, 
  MdPeople, 
  MdAccessTime, 
  MdHistory, 
  MdSettings,
  MdClose
} from 'react-icons/md';
import { FaFingerprint } from 'react-icons/fa';
import SidebarItem from './SidebarItem';

const MENU_ITEMS = [
  { path: '/', label: 'Dashboard', icon: MdDashboard },
  { path: '/devices', label: 'Devices', icon: MdDevices },
  { path: '/add-device', label: 'Add Device', icon: MdAddCircleOutline },
  { path: '/employees', label: 'Employees', icon: MdPeople },
  { path: '/attendance', label: 'Attendance Logs', icon: MdAccessTime },
  { path: '/sync-history', label: 'Sync History', icon: MdHistory },
  { path: '/settings', label: 'Settings', icon: MdSettings },
];

export default function Sidebar({ isOpen, setIsOpen, isCollapsed }) {
  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden transition-opacity"
          onClick={() => setIsOpen(false)}
        />
      )}
      
      {/* Sidebar Content */}
      <aside 
        className={`fixed top-0 left-0 h-full bg-white border-r border-gray-100 shadow-sm z-50 transition-all duration-300 flex flex-col
          ${isOpen ? 'translate-x-0' : '-translate-x-full'} 
          lg:translate-x-0
          ${isCollapsed ? 'lg:w-[80px]' : 'lg:w-[260px]'}
          w-[260px]
        `}
      >
        {/* Logo Area */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-gray-100">
          <Link to="/" className="flex items-center gap-2 overflow-hidden">
            <FaFingerprint className="text-3xl text-primary flex-shrink-0" />
            <span className={`text-xl font-bold text-gray-800 transition-opacity duration-300 ${isCollapsed ? 'lg:opacity-0 lg:w-0' : 'opacity-100'}`}>
              BioTrack
            </span>
          </Link>
          <button 
            className="lg:hidden text-gray-500 hover:text-gray-700 p-1"
            onClick={() => setIsOpen(false)}
          >
            <MdClose className="text-2xl" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-2 scrollbar-hide">
          {MENU_ITEMS.map((item) => (
            <div key={item.path} className="group relative">
              <SidebarItem 
                to={item.path} 
                icon={item.icon} 
                label={item.label}
                onClick={() => setIsOpen(false)}
                isCollapsed={isCollapsed}
              />
              {/* Tooltip for collapsed state */}
              {isCollapsed && (
                <div className="hidden lg:block absolute left-full ml-2 top-1/2 -translate-y-1/2 px-2 py-1 bg-gray-800 text-white text-sm rounded opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap z-50">
                  {item.label}
                </div>
              )}
            </div>
          ))}
        </nav>
      </aside>
    </>
  );
}
