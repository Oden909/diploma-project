import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import NotificationContainer from './components/NotificationContainer';
import DashboardPage from './pages/DashboardPage';
import TasksPage from './pages/TasksPage';
import TimerPage from './pages/TimerPage';
import ReportsPage from './pages/ReportsPage';
import SettingsPage from './pages/SettingsPage';
import { useNotifications } from './hooks/useNotification';

const App: React.FC = () => {
  const [page, setPage] = useState('dashboard');
  const { notifications } = useNotifications();
  const renderPage = () => { switch (page) { case 'dashboard': return <DashboardPage />; case 'tasks': return <TasksPage />; case 'timer': return <TimerPage />; case 'reports': return <ReportsPage />; case 'settings': return <SettingsPage />; default: return <DashboardPage />; } };
  return (<><Header currentPage={page} onNavigate={setPage} /><div className="container"><div className="main-layout"><Sidebar /><main className="content">{renderPage()}</main></div></div><NotificationContainer notifications={notifications} /></>);
};
export default App;
