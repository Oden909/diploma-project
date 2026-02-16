const PREFIX = 'ttp_';
export const StorageService = {
  get<T>(key: string, fallback: T): T { try { const d = localStorage.getItem(PREFIX + key); return d ? JSON.parse(d) : fallback; } catch { return fallback; } },
  set<T>(key: string, value: T): void { localStorage.setItem(PREFIX + key, JSON.stringify(value)); },
  clear(): void { Object.keys(localStorage).filter(k => k.startsWith(PREFIX)).forEach(k => localStorage.removeItem(k)); },
};
