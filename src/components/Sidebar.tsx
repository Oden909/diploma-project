import React from 'react';
import { useTaskStore } from '../store/taskStore';
const Sidebar: React.FC = () => {
  const currentProject = useTaskStore(s => s.currentProject);
  const currentFilter = useTaskStore(s => s.currentFilter);
  const setProject = useTaskStore(s => s.setProject);
  const setFilter = useTaskStore(s => s.setFilter);
  const projects = [{ key: 'all', label: '📁 Все проекты' }, { key: 'website', label: '🌐 Веб-сайт' }, { key: 'mobile', label: '📱 Мобильное приложение' }, { key: 'backend', label: '⚙️ Backend API' }];
  const filters = [{ key: 'today', label: '📅 Сегодня' }, { key: 'week', label: '📅 Неделя' }, { key: 'month', label: '📅 Месяц' }];
  return (<aside className="sidebar">
    <div className="sidebar-section"><h3>Проекты</h3>{projects.map(p => (<div key={p.key} className={`sidebar-item${currentProject === p.key ? ' active' : ''}`} onClick={() => setProject(p.key)}>{p.label}</div>))}</div>
    <div className="sidebar-section"><h3>Период</h3>{filters.map(f => (<div key={f.key} className={`sidebar-item${currentFilter === f.key ? ' active' : ''}`} onClick={() => setFilter(f.key)}>{f.label}</div>))}</div>
  </aside>);
};
export default Sidebar;
