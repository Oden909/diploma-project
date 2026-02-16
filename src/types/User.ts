export interface User { name: string; email: string; position: string; }
export interface Settings extends User { notifyEmail: boolean; notifyDesktop: boolean; notifyDailySummary: boolean; }
