import React, { useState, useEffect, useMemo } from 'react';
import { useTaskStore } from '../store/taskStore';
import StatsCard from '../components/StatsCard';
import ReportTable from '../components/ReportTable';
import { formatHours, todayISO } from '../utils/formatTime';
import { exportTasksCSV, exportTasksPDF } from '../utils/exportCSV';
import { notify } from '../hooks/useNotification';

const ReportsPage: React.FC = () => {
  const tasks = useTaskStore(s => s.tasks);
  const currentProject = useTaskStore(s => s.currentProject);
  const [from, setFrom] = useState(''); const [to, setTo] = useState('');
  useEffect(() => { setFrom(new Date(Date.now() - 7 * 86400000).toISOString().split('T')[0]); setTo(todayISO()); }, []);
  const filtered = useMemo(() => {
    let t = [...tasks]; if (from) t = t.filter(x => x.date >= from); if (to) t = t.filter(x => x.date <= to);
    if (currentProject !== 'all') t = t.filter(x => x.project === currentProject);
    return t.sort((a, b) => b.date.localeCompare(a.date));
  }, [tasks, from, to, currentProject]);
  const totalH = filtered.reduce((s, t) => s + t.time, 0); const completed = filtered.filter(t => t.status === 'completed').length;
  const avg = filtered.length > 0 ? totalH / filtered.length : 0;
  return (<div>
    <h2>📈 Отчёты</h2>
    <div style={{ marginBottom: 20, display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'flex-end' }}>
      <div className="form-group" style={{ flex: 1, minWidth: 150 }}><label>Дата от</label><input type="date" value={from} onChange={e => setFrom(e.target.value)} /></div>
      <div className="form-group" style={{ flex: 1, minWidth: 150 }}><label>Дата до</label><input type="date" value={to} onChange={e => setTo(e.target.value)} /></div>
      <button className="btn btn-primary" onClick={() => notify(`Отчёт: ${filtered.length} задач, ${formatHours(totalH)} ч`, 'success')}>📊 Сформировать</button>
      <div className="export-buttons"><button className="btn btn-secondary" onClick={() => { if (!filtered.length) { notify('Нет данных', 'error'); return; } exportTasksCSV(filtered); notify('CSV скачан', 'success'); }}>📥 CSV</button>
      <button className="btn btn-secondary" onClick={() => { if (!filtered.length) { notify('Нет данных', 'error'); return; } exportTasksPDF(filtered, from, to); notify('PDF', 'success'); }}>📥 PDF</button></div>
    </div>
    <div className="stats-grid"><StatsCard value={filtered.length} label="Задач" /><StatsCard value={formatHours(totalH)} label="Часов" /><StatsCard value={completed} label="Завершено" /><StatsCard value={formatHours(avg)} label="Среднее" /></div>
    <h3 style={{ marginBottom: 16 }}>Данные отчёта</h3><ReportTable tasks={filtered} />
  </div>);
};
export default ReportsPage;
