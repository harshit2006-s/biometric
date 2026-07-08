import { useState, useEffect } from 'react';
import { MdMonitor, MdWifi, MdWifiOff, MdPeople, MdCalendarToday, MdWarning } from 'react-icons/md';
import StatCard from '../components/dashboard/StatCard';
import AttendanceChart from '../components/dashboard/AttendanceChart';
import StatusPieChart from '../components/dashboard/StatusPieChart';
import RecentAttendance from '../components/dashboard/RecentAttendance';
import RecentActivity from '../components/dashboard/RecentActivity';
import QuickActions from '../components/dashboard/QuickActions';

export default function DashboardPage() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const stats = [
    { title: 'Total Devices', value: '26', change: '+2', icon: MdMonitor, theme: 'blue' },
    { title: 'Online Devices', value: '21', change: '+1', icon: MdWifi, theme: 'green' },
    { title: 'Offline Devices', value: '5', change: '-1', icon: MdWifiOff, theme: 'red' },
    { title: 'Total Employees', value: '352', change: '+12', icon: MdPeople, theme: 'purple' },
    { title: "Today's Attendance", value: '289', change: '+5%', icon: MdCalendarToday, theme: 'orange' },
    { title: 'Failed Syncs', value: '2', change: '-3', icon: MdWarning, theme: 'yellow' },
  ];

  const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  const timeOptions = { hour: '2-digit', minute: '2-digit' };

  return (
    <div className="flex flex-col gap-6">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Good Morning, Admin</h1>
          <p className="text-gray-500 mt-1">Here's what's happening on your BioTrack Dashboard today.</p>
        </div>
        <div className="text-right">
          <p className="text-sm font-medium text-gray-500">{currentTime.toLocaleDateString(undefined, dateOptions)}</p>
          <p className="text-xl font-bold text-primary">{currentTime.toLocaleTimeString(undefined, timeOptions)}</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {stats.map((stat, idx) => (
          <StatCard key={idx} {...stat} />
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <AttendanceChart />
        </div>
        <div className="lg:col-span-1">
          <StatusPieChart />
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <RecentAttendance />
        </div>
        <div className="xl:col-span-1 flex flex-col gap-6">
          <RecentActivity />
          <QuickActions />
        </div>
      </div>
    </div>
  );
}
