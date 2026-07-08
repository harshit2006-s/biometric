import { NavLink } from 'react-router-dom';

export default function SidebarItem({ to, icon: Icon, label, onClick, isCollapsed }) {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) =>
        `flex items-center px-4 py-3 rounded-xl transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-primary/50 ${
          isCollapsed ? 'justify-center lg:px-0' : 'gap-3'
        } ${
          isActive
            ? 'bg-primary text-white shadow-md shadow-primary/30'
            : 'text-gray-600 hover:bg-gray-100 hover:text-primary'
        }`
      }
    >
      <Icon className="text-xl flex-shrink-0" />
      <span className={`font-medium whitespace-nowrap transition-opacity duration-300 ${isCollapsed ? 'lg:hidden' : 'block'}`}>
        {label}
      </span>
    </NavLink>
  );
}
