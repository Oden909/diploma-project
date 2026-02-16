import { create } from 'zustand';
import { Task, Priority, Status, ProjectKey } from '../types/Task';
import { StorageService } from '../services/api';
import { todayISO, generateId } from '../utils/formatTime';

const DEFAULT_TASKS: Task[] = [
  { id: 1, name: 'Разработка API авторизации', project: 'website', priority: 'high', status: 'in-progress', time: 2.5, date: '2025-12-03' },
  { id: 2, name: 'Вёрстка главной страницы', project: 'website', priority: 'medium', status: 'in-progress', time: 1.5, date: '2025-12-03' },
  { id: 3, name: 'Code review модуля отчётов', project: 'backend', priority: 'medium', status: 'completed', time: 1.0, date: '2025-12-02' },
  { id: 4, name: 'Настройка CI/CD pipeline', project: 'backend', priority: 'high', status: 'completed', time: 3.0, date: '2025-12-01' },
  { id: 5, name: 'Дизайн экрана профиля', project: 'mobile', priority: 'low', status: 'pending', time: 0, date: '2025-12-04' },
];

const nextStatus: Record<Status, Status> = { 'pending': 'in-progress', 'in-progress': 'completed', 'completed': 'pending' };

interface TaskState {
  tasks: Task[]; currentProject: string; currentFilter: string;
  addTask: (name: string, project: ProjectKey, priority: Priority) => void;
  updateTask: (id: number, data: Partial<Task>) => void;
  deleteTask: (id: number) => void;
  changeStatus: (id: number) => void;
  addTime: (id: number, hours: number) => void;
  setProject: (p: string) => void;
  setFilter: (f: string) => void;
}

export const useTaskStore = create<TaskState>((set) => ({
  tasks: StorageService.get<Task[]>('tasks', DEFAULT_TASKS),
  currentProject: 'all',
  currentFilter: 'all',
  addTask: (name, project, priority) => set(s => { const tasks = [...s.tasks, { id: generateId(), name, project, priority, status: 'pending' as Status, time: 0, date: todayISO() }]; StorageService.set('tasks', tasks); return { tasks }; }),
  updateTask: (id, data) => set(s => { const tasks = s.tasks.map(t => t.id === id ? { ...t, ...data } : t); StorageService.set('tasks', tasks); return { tasks }; }),
  deleteTask: (id) => set(s => { const tasks = s.tasks.filter(t => t.id !== id); StorageService.set('tasks', tasks); return { tasks }; }),
  changeStatus: (id) => set(s => { const tasks = s.tasks.map(t => t.id === id ? { ...t, status: nextStatus[t.status] } : t); StorageService.set('tasks', tasks); return { tasks }; }),
  addTime: (id, hours) => set(s => { const tasks = s.tasks.map(t => { if (t.id !== id) return t; return { ...t, time: parseFloat((t.time + hours).toFixed(2)), date: todayISO(), status: t.status === 'pending' ? 'in-progress' as Status : t.status }; }); StorageService.set('tasks', tasks); return { tasks }; }),
  setProject: (currentProject) => set({ currentProject }),
  setFilter: (currentFilter) => set({ currentFilter }),
}));

export function filterTasks(tasks: Task[], currentProject: string, currentFilter: string): Task[] {
  let filtered = [...tasks];
  if (currentProject !== 'all') filtered = filtered.filter(t => t.project === currentProject);
  if (currentFilter !== 'all') {
    const today = todayISO();
    if (currentFilter === 'today') filtered = filtered.filter(t => t.date === today);
    else if (currentFilter === 'week') { const w = new Date(Date.now() - 7 * 86400000).toISOString().split('T')[0]; filtered = filtered.filter(t => t.date >= w); }
    else if (currentFilter === 'month') { const m = new Date(Date.now() - 30 * 86400000).toISOString().split('T')[0]; filtered = filtered.filter(t => t.date >= m); }
  }
  return filtered;
}
