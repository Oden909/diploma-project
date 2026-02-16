import React from 'react';
import { useAuthStore } from '../store/authStore';
interface Props { currentPage: string; onNavigate: (page: string) => void; }
const pages = [{ key: 'dashboard', label: '📊 Дашборд' }, { key: 'tasks', label: '📋 Задачи' }, { key: 'timer', label: '⏱ Таймер' }, { key: 'reports', label: '📈 Отчёты' }, { key: 'settings', label: '⚙️ Настройки' }];
const Header: React.FC<Props> = ({ currentPage, onNavigate }) => {
  const name = useAuthStore(s => s.settings.name);
  return (<header><div className="container">
    <div className="header-content"><div className="logo">⏱ TimeTrack Pro</div><div className="user-info"><div className="user-badge">👤 {name}</div><div className="user-badge">🟢 Online</div></div></div>
    <nav>{pages.map(p => (<button key={p.key} className={`nav-btn${currentPage === p.key ? ' active' : ''}`} onClick={() => onNavigate(p.key)}>{p.label}</button>))}</nav>
  </div></header>);
};
export default Header;
