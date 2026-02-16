import React from 'react';
import { Task } from '../types/Task';
import { getProjectName } from '../types/Project';
import { formatHours, formatDate } from '../utils/formatTime';
const sl: Record<string, string> = { pending: 'Ожидает', 'in-progress': 'В работе', completed: 'Завершена' };
const ReportTable: React.FC<{ tasks: Task[] }> = ({ tasks }) => (
  <table className="report-table"><thead><tr><th>Дата</th><th>Задача</th><th>Проект</th><th>Время (ч)</th><th>Статус</th></tr></thead>
  <tbody>{tasks.length === 0 ? (<tr><td colSpan={5} style={{ textAlign: 'center', padding: 30 }}>Нет данных</td></tr>) : tasks.map(t => (
    <tr key={t.id}><td>{formatDate(t.date)}</td><td>{t.name}</td><td>{getProjectName(t.project)}</td><td>{formatHours(t.time)}</td><td><span className={`status-badge status-${t.status}`}>{sl[t.status]}</span></td></tr>
  ))}</tbody></table>
);
export default ReportTable;
