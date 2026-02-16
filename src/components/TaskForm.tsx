import React, { useState } from 'react';
import { Priority, ProjectKey } from '../types/Task';
import { useTaskStore } from '../store/taskStore';
import { notify } from '../hooks/useNotification';
const TaskForm: React.FC = () => {
  const [name, setName] = useState(''); const [project, setProject] = useState<ProjectKey | ''>(''); const [priority, setPriority] = useState<Priority>('medium');
  const addTask = useTaskStore(s => s.addTask);
  const submit = () => {
    if (!name.trim()) { notify('Введите название задачи', 'error'); return; }
    if (!project) { notify('Выберите проект', 'error'); return; }
    addTask(name.trim(), project, priority); setName(''); setProject(''); setPriority('medium');
    notify(`Задача "${name}" добавлена!`, 'success');
  };
  return (<div className="task-form">
    <div className="form-group"><label>Название задачи</label><input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Введите название..." onKeyDown={e => e.key === 'Enter' && submit()} /></div>
    <div className="form-group"><label>Проект</label><select value={project} onChange={e => setProject(e.target.value as ProjectKey)}><option value="">Выберите проект</option><option value="website">🌐 Веб-сайт</option><option value="mobile">📱 Мобильное приложение</option><option value="backend">⚙️ Backend API</option></select></div>
    <div className="form-group"><label>Приоритет</label><select value={priority} onChange={e => setPriority(e.target.value as Priority)}><option value="low">🟢 Низкий</option><option value="medium">🟡 Средний</option><option value="high">🔴 Высокий</option></select></div>
    <button className="btn btn-primary" style={{ alignSelf: 'flex-end' }} onClick={submit}>➕ Добавить</button>
  </div>);
};
export default TaskForm;
