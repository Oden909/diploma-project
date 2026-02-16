export type Priority = 'low' | 'medium' | 'high';
export type Status = 'pending' | 'in-progress' | 'completed';
export type ProjectKey = 'website' | 'mobile' | 'backend';
export interface Task { id: number; name: string; project: ProjectKey; priority: Priority; status: Status; time: number; date: string; }
