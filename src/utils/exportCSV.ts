import { Task } from '../types/Task';
import { getProjectName } from '../types/Project';
import { todayISO } from './formatTime';
const pl: Record<string, string> = { low: 'Низкий', medium: 'Средний', high: 'Высокий' };
const sl: Record<string, string> = { pending: 'Ожидает', 'in-progress': 'В работе', completed: 'Завершена' };
export function exportTasksCSV(tasks: Task[]): void {
  const BOM = '\uFEFF';
  let csv = BOM + 'Дата;Задача;Проект;Приоритет;Время (ч);Статус\n';
  tasks.forEach(t => { csv += `${t.date};${t.name};${getProjectName(t.project).replace(/[🌐📱⚙️]/g, '').trim()};${pl[t.priority] || t.priority};${t.time};${sl[t.status] || t.status}\n`; });
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = `timetrack_report_${todayISO()}.csv`; a.click(); URL.revokeObjectURL(url);
}
export function exportTasksPDF(tasks: Task[], from: string, to: string): void {
  const totalH = tasks.reduce((s, t) => s + t.time, 0); const completed = tasks.filter(t => t.status === 'completed').length;
  const pw = window.open('', '_blank'); if (!pw) return;
  pw.document.write(`<!DOCTYPE html><html><head><title>Отчёт TimeTrack Pro</title><style>body{font-family:Arial,sans-serif;padding:40px;color:#333}h1{color:#ab87ee}table{width:100%;border-collapse:collapse;margin-top:15px}th{background:#f5f5f5;text-align:left;padding:10px;border-bottom:2px solid #ddd}td{padding:10px;border-bottom:1px solid #eee}.summary{display:flex;gap:20px;margin:20px 0}.si{background:#f5f5f5;padding:15px 20px;border-radius:8px;text-align:center;flex:1}.si strong{display:block;font-size:24px;color:#ab87ee}</style></head><body><h1>TimeTrack Pro — Отчёт</h1><p>Период: ${from || 'все'} — ${to || 'сегодня'}</p><div class="summary"><div class="si"><strong>${tasks.length}</strong>Задач</div><div class="si"><strong>${totalH.toFixed(1)}</strong>Часов</div><div class="si"><strong>${completed}</strong>Завершено</div></div><table><thead><tr><th>Дата</th><th>Задача</th><th>Проект</th><th>Время</th><th>Статус</th></tr></thead><tbody>${tasks.map(t => '<tr><td>'+t.date+'</td><td>'+t.name+'</td><td>'+getProjectName(t.project).replace(/[🌐📱⚙️]/g,'').trim()+'</td><td>'+t.time+'</td><td>'+(sl[t.status]||t.status)+'</td></tr>').join('')}</tbody></table></body></html>`);
  pw.document.close(); pw.print();
}
