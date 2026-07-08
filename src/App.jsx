import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import DashboardPage from './pages/DashboardPage';
import DevicesPage from './pages/DevicesPage';
import AddDevicePage from './pages/AddDevicePage';
import EmployeesPage from './pages/EmployeesPage';
import AttendanceLogsPage from './pages/AttendanceLogsPage';
import SyncHistoryPage from './pages/SyncHistoryPage';
import SettingsPage from './pages/SettingsPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<DashboardPage />} />
          <Route path="devices" element={<DevicesPage />} />
          <Route path="add-device" element={<AddDevicePage />} />
          <Route path="employees" element={<EmployeesPage />} />
          <Route path="attendance" element={<AttendanceLogsPage />} />
          <Route path="sync-history" element={<SyncHistoryPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
