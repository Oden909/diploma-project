import React, { useState, useMemo } from 'react';
import { useTaskStore, filterTasks } from '../store/taskStore';
import TaskForm from '../components/TaskForm';
import TaskCard from '../components/TaskCard';
import EditModal from '../components/EditModal';
import { Task } from '../types/Task';
import { notify } from '../hooks/useNotification';

const TasksPage: React.FC = () => {
  const tasks = useTaskStore(s => s.tasks);
  const currentProject = useTaskStore(s => s.currentProject);
  const currentFilter = useTaskStore(s => s.currentFilter);
  const { changeStatus, deleteTask, updateTask } = useTaskStore();
  const [editing, setEditing] = useState<Task | null>(null);
  const filtered = useMemo(() => filterTasks(tasks, currentProject, currentFilter), [tasks, currentProject, currentFilter]);
  const handleDelete = (id: number) => { const t = filtered.find(x => x.id === id); if (t && window.confirm(`Удалить "${t.name}"?`)) { deleteTask(id); notify('Задача удалена', 'info'); } };
  const handleStatus = (id: number) => { changeStatus(id); notify('Статус обновлён', 'success'); };
  const handleSave = (id: number, data: Partial<Task>) => { updateTask(id, data); setEditing(null); notify('Задача обновлена', 'success'); };
  return (<div>
    <h2>📋 Задачи</h2><TaskForm />
    <h3 style={{ marginBottom: 16 }}>Список задач</h3>
    <div className="tasks-list">{filtered.length === 0 ? (<div className="empty-state"><div className="empty-state-icon">📋</div><div>Нет задач. Добавьте первую!</div></div>) : filtered.map(t => (<TaskCard key={t.id} task={t} onChangeStatus={handleStatus} onEdit={id => setEditing(filtered.find(x => x.id === id) || null)} onDelete={handleDelete} />))}</div>
    {editing && <EditModal task={editing} onSave={handleSave} onClose={() => setEditing(null)} />}
  </div>);
};
export default TasksPage;
