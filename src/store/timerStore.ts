import { create } from 'zustand';
import { Session } from '../types/Report';
import { StorageService } from '../services/api';
import { generateId, todayISO } from '../utils/formatTime';

interface TimerState {
  running: boolean; paused: boolean; seconds: number; taskId: number | null; startTime: string | null; sessions: Session[];
  tick: () => void; start: (taskId: number) => void; pause: () => void; resume: () => void; stop: () => Session | null; reset: () => void;
}

export const useTimerStore = create<TimerState>((set, get) => ({
  running: false, paused: false, seconds: 0, taskId: null, startTime: null,
  sessions: StorageService.get<Session[]>('sessions', []),
  tick: () => set(s => ({ seconds: s.seconds + 1 })),
  start: (taskId) => set({ running: true, paused: false, seconds: 0, taskId, startTime: new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }) }),
  pause: () => set({ running: false, paused: true }),
  resume: () => set({ running: true, paused: false }),
  stop: () => {
    const { seconds, taskId, startTime, sessions } = get();
    if (seconds < 1 || !taskId) { get().reset(); return null; }
    const hours = parseFloat((seconds / 3600).toFixed(2));
    const session: Session = { id: generateId(), taskId, taskName: '', project: '', duration: seconds, hours, startTime: startTime || '', endTime: new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }), date: todayISO() };
    const updated = [session, ...sessions];
    StorageService.set('sessions', updated);
    set({ running: false, paused: false, seconds: 0, taskId: null, startTime: null, sessions: updated });
    return session;
  },
  reset: () => set({ running: false, paused: false, seconds: 0, taskId: null, startTime: null }),
}));
