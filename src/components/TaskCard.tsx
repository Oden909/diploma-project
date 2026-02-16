import React from 'react';
import { Task } from '../types/Task';
import { getProjectName } from '../types/Project';
import { formatHours, formatDate } from '../utils/formatTime';
const pl: Record<string, string> = { low: '🟢 Низкий', medium: '🟡 Средний', high: '🔴 Высокий' };
const sl: Record<string, string> = { pending: 'Ожидает', 'in-progress': 'В работе', completed: 'Завершена' };
interface Props { task: Task; showActions?: boolean; onChangeStatus?: (id: number) => void; onEdit?: (id: number) => void; onDelete?: (id: number) => void; }
const TaskCard: React.FC<Props> = ({ task, showActions = true, onChangeStatus, onEdit, onDelete }) => (
  <div className="task-card">
    <div className="task-info"><h4>{task.name}</h4><p>{getProjectName(task.project)} · {formatDate(task.date)}</p></div>
    <div className="task-details">
      <div className="task-detail-item"><span className="task-detail-label">Приоритет</span><span className="task-detail-value">{pl[task.priority]}</span></div>
      <div className="task-detail-item"><span className="task-detail-label">Время</span><span className="task-detail-value">{formatHours(task.time)} ч</span></div>
      <div className="task-detail-item"><span className="task-detail-label">Статус</span><span className={`status-badge status-${task.status}`}>{sl[task.status]}</span></div>
    </div>
    {showActions && <div className="task-actions">
      <button className="btn-status" onClick={() => onChangeStatus?.(task.id)}>↻ Статус</button>
      <button className="btn-status" style={{ background: '#2f2344' }} onClick={() => onEdit?.(task.id)}>✏️</button>
      <button className="btn btn-danger" onClick={() => onDelete?.(task.id)}>🗑</button>
    </div>}
  </div>
);
export default TaskCard;
