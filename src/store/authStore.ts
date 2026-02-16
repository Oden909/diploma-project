import { create } from 'zustand';
import { Settings } from '../types/User';
import { StorageService } from '../services/api';
const DEFAULT: Settings = { name: 'Иван Петров', email: 'ivan@example.com', position: 'Senior Developer', notifyEmail: true, notifyDesktop: true, notifyDailySummary: false };
interface AuthState { settings: Settings; updateSettings: (data: Partial<Settings>) => void; clearAll: () => void; }
export const useAuthStore = create<AuthState>((set) => ({
  settings: StorageService.get<Settings>('settings', DEFAULT),
  updateSettings: (data) => set(s => { const settings = { ...s.settings, ...data }; StorageService.set('settings', settings); return { settings }; }),
  clearAll: () => { StorageService.clear(); window.location.reload(); },
}));
