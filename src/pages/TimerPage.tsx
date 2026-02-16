import React, { useState } from 'react';
import { useTaskStore } from '../store/taskStore';
import { useTimerStore } from '../store/timerStore';
import { useTimerTick } from '../hooks/useTimer';
import TimerDisplay from '../components/TimerDisplay';
import { getProjectName } from '../types/Project';
import { formatTime } from '../utils/formatTime';
import { notify } from '../hooks/useNotification';

const TimerPage: React.FC = () => {
  useTimerTick();
  const allTasks = useTaskStore(s => s.tasks);
  const addTime = useTaskStore(s => s.addTime);
  const activeTasks = allTasks.filter(t => t.status !== 'completed');
  const { running, paused, seconds, taskId, startTime, sessions, start, pause, resume, stop, reset } = useTimerStore();
  const selectedTask = allTasks.find(t => t.id === taskId);
  const [selectedId, setSelectedId] = useState('');
  const handleStart = () => { const id = parseInt(selectedId); if (!id) { notify('Выберите задачу', 'error'); return; } if (paused) { resume(); notify('Возобновлён', 'success'); return; } start(id); notify('Таймер запущен!', 'success'); };
  const handleStop = () => { const tid = taskId; const session = stop(); if (session && tid) { const task = allTasks.find(t => t.id === tid); if (task) { session.taskName = task.name; session.project = task.project; } addTime(session.taskId, session.hours); notify(`Записано: ${formatTime(session.duration)} (${session.hours} ч)`, 'success'); } };
  const handleReset = () => { if (running && !window.confirm('Сбросить без сохранения?')) return; reset(); notify('Сброшен', 'info'); };
  const h = Math.floor(seconds / 3600); const m = Math.floor((seconds % 3600) / 60);
  return (<div>
    <h2>⏱ Таймер</h2>
    <div className="form-group" style={{ maxWidth: 400, marginBottom: 30 }}><label>Выберите задачу</label>
      <select value={selectedId} onChange={e => setSelectedId(e.target.value)} disabled={running}><option value="">— Выберите задачу —</option>{activeTasks.map(t => <option key={t.id} value={t.id}>{t.name} ({getProjectName(t.project)})</option>)}</select></div>
    <TimerDisplay seconds={seconds} />
    <div className="timer-controls">
      <button className="btn btn-primary btn-timer" onClick={handleStart} disabled={running}>▶ {paused ? 'Продолжить' : 'Старт'}</button>
      <button className="btn btn-secondary btn-timer" onClick={pause} disabled={!running}>⏸ Пауза</button>
      <button className="btn btn-secondary btn-timer" onClick={handleStop} disabled={!running && !paused}>⏹ Стоп</button>
      <button className="btn btn-secondary btn-timer" onClick={handleReset}>↻ Сброс</button>
    </div>
    <div style={{ marginTop: 30, padding: 20, background: '#f5f5f5', borderRadius: 8 }}>
      <h3 style={{ marginBottom: 16 }}>Текущая сессия</h3>
      <p><strong>Задача:</strong> {selectedTask ? selectedTask.name : '— не выбрана —'}</p>
      <p><strong>Проект:</strong> {selectedTask ? getProjectName(selectedTask.project) : '—'}</p>
      <p><strong>Начало:</strong> {startTime || '—'}</p>
      <p><strong>Затрачено:</strong> {h} ч {m} мин</p>
    </div>
    <div style={{ marginTop: 30 }}><h3 style={{ marginBottom: 16 }}>История сессий</h3>
      {sessions.length === 0 ? <div className="empty-state" style={{ padding: 20 }}>Нет сессий</div> : sessions.slice(0, 20).map(s => (
        <div key={s.id} className="session-item"><div><strong>{s.taskName || 'Задача'}</strong> · {getProjectName(s.project)}</div><div>{s.startTime} → {s.endTime} · <strong>{formatTime(s.duration)}</strong> ({s.hours} ч)</div></div>
      ))}</div>
  </div>);
};
export default TimerPage;
