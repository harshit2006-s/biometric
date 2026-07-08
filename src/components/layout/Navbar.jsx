import { MdMenu, MdNotifications, MdSearch } from 'react-icons/md';

export default function Navbar({ setIsOpen, isCollapsed, setIsCollapsed }) {
  return (
    <header className="h-16 bg-white border-b border-gray-100 shadow-sm flex items-center justify-between px-4 lg:px-8 sticky top-0 z-30">
      <div className="flex items-center gap-4">
        {/* Mobile Menu Toggle */}
        <button 
          className="lg:hidden p-2 text-gray-500 hover:bg-gray-100 rounded-lg transition-colors"
          onClick={() => setIsOpen(true)}
        >
          <MdMenu className="text-2xl" />
        </button>

        {/* Tablet/Desktop Collapse Toggle */}
        <button 
          className="hidden lg:block p-2 text-gray-500 hover:bg-gray-100 rounded-lg transition-colors"
          onClick={() => setIsCollapsed(!isCollapsed)}
        >
          <MdMenu className="text-2xl" />
        </button>

        {/* We could make this dynamic based on route if we wanted, but static for now or generic */}
        <h2 className="text-xl font-semibold text-gray-800 hidden sm:block">Overview</h2>
      </div>

      <div className="flex items-center gap-4 sm:gap-6">
        {/* Search Bar */}
        <div className="relative hidden md:block">
          <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xl" />
          <input 
            type="text" 
            placeholder="Search records..." 
            className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all w-64"
          />
        </div>

        {/* Date & Time */}
        <div className="hidden lg:block text-sm text-gray-500 font-medium">
          {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
        </div>

        {/* Notifications */}
        <button className="relative p-2 text-gray-500 hover:bg-gray-100 rounded-lg transition-colors">
          <MdNotifications className="text-2xl" />
          <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

        {/* User Avatar */}
        <div className="flex items-center gap-3 pl-2 sm:border-l sm:border-gray-200 cursor-pointer hover:bg-gray-50 p-1 rounded-lg transition-colors">
          <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold shadow-sm">
            A
          </div>
          <div className="hidden sm:block text-sm">
            <p className="font-semibold text-gray-700 leading-tight">Admin User</p>
            <p className="text-xs text-gray-500">HR Manager</p>
          </div>
        </div>
      </div>
    </header>
  );
}
