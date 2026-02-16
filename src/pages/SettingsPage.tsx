import React, { useState } from 'react';
import { useAuthStore } from '../store/authStore';
import { notify } from '../hooks/useNotification';
const SettingsPage: React.FC = () => {
  const { settings, updateSettings, clearAll } = useAuthStore();
  const [name, setName] = useState(settings.name); const [email, setEmail] = useState(settings.email); const [position, setPosition] = useState(settings.position);
  const [ne, setNe] = useState(settings.notifyEmail); const [nd, setNd] = useState(settings.notifyDesktop); const [ns, setNs] = useState(settings.notifyDailySummary);
  return (<div><h2>⚙️ Настройки</h2><div style={{ maxWidth: 500 }}>
    <h3 style={{ margin: '20px 0 16px' }}>Профиль</h3>
    <div className="form-group" style={{ marginBottom: 12 }}><label>Имя</label><input type="text" value={name} onChange={e => setName(e.target.value)} /></div>
    <div className="form-group" style={{ marginBottom: 12 }}><label>Email</label><input type="email" value={email} onChange={e => setEmail(e.target.value)} /></div>
    <div className="form-group" style={{ marginBottom: 12 }}><label>Должность</label><input type="text" value={position} onChange={e => setPosition(e.target.value)} /></div>
    <button className="btn btn-primary" style={{ marginTop: 10 }} onClick={() => { updateSettings({ name: name.trim(), email: email.trim(), position: position.trim() }); notify('Профиль сохранён!', 'success'); }}>💾 Сохранить профиль</button>
    <h3 style={{ margin: '30px 0 16px' }}>Уведомления</h3>
    <div style={{ display: 'flex', gap: 12, marginBottom: 12 }}><input type="checkbox" id="ne" checked={ne} onChange={e => setNe(e.target.checked)} /><label htmlFor="ne">Уведомления на email</label></div>
    <div style={{ display: 'flex', gap: 12, marginBottom: 12 }}><input type="checkbox" id="nd" checked={nd} onChange={e => setNd(e.target.checked)} /><label htmlFor="nd">Desktop уведомления</label></div>
    <div style={{ display: 'flex', gap: 12 }}><input type="checkbox" id="ns" checked={ns} onChange={e => setNs(e.target.checked)} /><label htmlFor="ns">Ежедневный отчёт</label></div>
    <button className="btn btn-primary" style={{ marginTop: 16 }} onClick={() => { updateSettings({ notifyEmail: ne, notifyDesktop: nd, notifyDailySummary: ns }); notify('Уведомления сохранены!', 'success'); }}>💾 Сохранить уведомления</button>
    <h3 style={{ margin: '30px 0 16px' }}>Управление данными</h3>
    <button className="btn btn-danger" style={{ width: '100%', padding: '10px 20px', fontSize: 14 }} onClick={() => window.confirm('Удалить все данные?') && clearAll()}>🗑 Очистить все данные</button>
  </div></div>);
};
export default SettingsPage;
