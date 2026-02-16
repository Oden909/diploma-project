import React, { useState } from 'react';
import { Task, Priority, ProjectKey } from '../types/Task';
interface Props { task: Task; onSave: (id: number, data: Partial<Task>) => void; onClose: () => void; }
const EditModal: React.FC<Props> = ({ task, onSave, onClose }) => {
  const [name, setName] = useState(task.name); const [project, setProject] = useState<ProjectKey>(task.project);
  const [priority, setPriority] = useState<Priority>(task.priority); const [time, setTime] = useState(task.time);
  return (<div className="modal-overlay" onClick={onClose}><div className="modal" onClick={e => e.stopPropagation()}>
    <h3>✏️ Редактирование задачи</h3>
    <div className="form-group"><label>Название</label><input type="text" value={name} onChange={e => setName(e.target.value)} /></div>
    <div className="form-group"><label>Проект</label><select value={project} onChange={e => setProject(e.target.value as ProjectKey)}><option value="website">🌐 Веб-сайт</option><option value="mobile">📱 Мобильное приложение</option><option value="backend">⚙️ Backend API</option></select></div>
    <div className="form-group"><label>Приоритет</label><select value={priority} onChange={e => setPriority(e.target.value as Priority)}><option value="low">🟢 Низкий</option><option value="medium">🟡 Средний</option><option value="high">🔴 Высокий</option></select></div>
    <div className="form-group"><label>Время (часы)</label><input type="number" value={time} onChange={e => setTime(parseFloat(e.target.value) || 0)} min="0" step="0.1" /></div>
    <div className="modal-actions"><button className="btn btn-secondary" onClick={onClose}>Отмена</button><button className="btn btn-primary" onClick={() => onSave(task.id, { name: name.trim() || task.name, project, priority, time })}>💾 Сохранить</button></div>
  </div></div>);
};
export default EditModal;
