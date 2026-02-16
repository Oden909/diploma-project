import { ProjectKey } from './Task';
export interface ProjectInfo { key: ProjectKey; name: string; icon: string; }
export const PROJECTS: ProjectInfo[] = [
  { key: 'website', name: 'Веб-сайт', icon: '🌐' },
  { key: 'mobile', name: 'Мобильное приложение', icon: '📱' },
  { key: 'backend', name: 'Backend API', icon: '⚙️' },
];
export function getProjectName(key: string): string { const p = PROJECTS.find(pr => pr.key === key); return p ? `${p.icon} ${p.name}` : key; }
