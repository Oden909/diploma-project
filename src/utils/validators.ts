export function validateTaskName(name: string): string | null { if (!name.trim()) return 'Введите название'; if (name.length < 2) return 'Минимум 2 символа'; return null; }
export function validateEmail(email: string): string | null { if (!email) return 'Введите email'; if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) return 'Некорректный email'; return null; }
