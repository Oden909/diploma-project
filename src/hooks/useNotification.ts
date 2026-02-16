import { useState, useCallback } from 'react';
export type NotificationType = 'success' | 'error' | 'info';
interface Notification { id: number; message: string; type: NotificationType; }
let globalNotify: ((msg: string, type?: NotificationType) => void) | null = null;
export function notify(msg: string, type: NotificationType = 'info') { if (globalNotify) globalNotify(msg, type); }
export function useNotifications() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const addNotification = useCallback((message: string, type: NotificationType = 'info') => {
    const id = Date.now(); setNotifications(prev => [...prev, { id, message, type }]);
    setTimeout(() => setNotifications(prev => prev.filter(n => n.id !== id)), 3000);
  }, []);
  globalNotify = addNotification;
  return { notifications, notify: addNotification };
}
