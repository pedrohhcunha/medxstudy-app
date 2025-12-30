import { format, isToday, isYesterday, startOfDay } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import type { Note } from '@/types/api';

export function formatDayLabel(date: Date): string {
  if (isToday(date)) return 'Hoje';
  if (isYesterday(date)) return 'Ontem';
  return format(date, "d 'de' MMMM", { locale: ptBR });
}

export function groupNotesByDay(notes: Note[]): Record<string, Note[]> {
  const grouped: Record<string, Note[]> = {};

  notes.forEach((note) => {
    const dayKey = format(startOfDay(new Date(note.createdAt)), 'yyyy-MM-dd');
    if (!grouped[dayKey]) {
      grouped[dayKey] = [];
    }
    grouped[dayKey].push(note);
  });

  return grouped;
}

export function sortGroupKeys(keys: string[]): string[] {
  return keys.sort((a, b) => {
    const dateA = new Date(a);
    const dateB = new Date(b);
    return dateB.getTime() - dateA.getTime();
  });
}
