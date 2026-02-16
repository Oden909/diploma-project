import React, { useMemo } from 'react';
import { useTaskStore, filterTasks } from '../store/taskStore';
import { useTimerStore } from '../store/timerStore';
import StatsCard from '../components/StatsCard';
import TaskCard from '../components/TaskCard';
import { formatHours, todayISO } from '../utils/formatTime';

const DashboardPage: React.FC = () => {
  const tasks = useTaskStore(s => s.tasks);
  const currentProject = useTaskStore(s => s.currentProject);
  const currentFilter = useTaskStore(s => s.currentFilter);
  const timerSeconds = useTimerStore(s => s.seconds);
  const timerRunning = useTimerStore(s => s.running);
  const filtered = useMemo(() => filterTasks(tasks, currentProject, currentFilter), [tasks, currentProject, currentFilter]);
  const today = todayISO();
  const todayH = filtered.filter(t => t.date === today).reduce((s, t) => s + t.time, 0) + (timerRunning ? timerSeconds / 3600 : 0);
  const weekAgo = new Date(Date.now() - 7 * 86400000).toISOString().split('T')[0];
  const weekH = filtered.filter(t => t.date >= weekAgo).reduce((s, t) => s + t.time, 0) + (timerRunning ? timerSeconds / 3600 : 0);
  const active = filtered.filter(t => t.status !== 'completed').length;
  const completed = filtered.filter(t => t.status === 'completed').length;
  const recent = [...filtered].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);
  return (<div>
    <h2>📊 Дашборд</h2>
    <p style={{ color: '#2f2344', marginBottom: 20 }}>TimeTrack Pro — система учёта рабочего времени и управления задачами</p>
    <div className="stats-grid">
      <StatsCard value={formatHours(todayH)} label="Часов сегодня" />
      <StatsCard value={formatHours(weekH)} label="Часов за неделю" />
      <StatsCard value={active} label="Активных задач" />
      <StatsCard value={completed} label="Завершённых задач" />
    </div>
    <h3 style={{ marginTop: 30, marginBottom: 16 }}>Последние задачи</h3>
    <div className="tasks-list">{recent.length === 0 ? (<div className="empty-state"><div className="empty-state-icon">📋</div><div>Нет задач</div></div>) : recent.map(t => <TaskCard key={t.id} task={t} showActions={false} />)}</div>
  </div>);
};
export default DashboardPage;
