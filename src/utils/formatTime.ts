export function formatTime(seconds: number): string {
  const h = Math.floor(seconds / 3600); const m = Math.floor((seconds % 3600) / 60); const s = seconds % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}
export function formatHours(h: number): string { return Number(h).toFixed(1); }
export function formatDate(d: string): string { if (!d) return '—'; return new Date(d).toLocaleDateString('ru-RU'); }
export function todayISO(): string { return new Date().toISOString().split('T')[0]; }
export function generateId(): number { return Date.now() + Math.floor(Math.random() * 1000); }
