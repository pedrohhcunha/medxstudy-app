import type { ChatSession } from '@/types/api';
import {
  compareDesc,
  format,
  isToday,
  isYesterday,
  parse,
  parseISO,
  startOfDay,
} from 'date-fns';
import { ptBR } from 'date-fns/locale';

export type GroupedChats = {
  [key: string]: ChatSession[];
};

export const formatDayLabel = (date: Date): string => {
  const dateToCheck = startOfDay(date);

  if (isToday(dateToCheck)) {
    return 'Hoje';
  }

  if (isYesterday(dateToCheck)) {
    return 'Ontem';
  }

  return format(dateToCheck, "d 'de' MMMM", { locale: ptBR });
};

export const groupChatsByDay = (chats: ChatSession[]): GroupedChats => {
  const grouped: GroupedChats = {};

  chats.forEach((chat) => {
    const date = parseISO(chat.lastMessageAt);
    const dayKey = format(startOfDay(date), 'yyyy-MM-dd');

    if (!grouped[dayKey]) {
      grouped[dayKey] = [];
    }

    grouped[dayKey].push(chat);
  });

  Object.keys(grouped).forEach((key) => {
    grouped[key].sort((a, b) => {
      return compareDesc(parseISO(a.lastMessageAt), parseISO(b.lastMessageAt));
    });
  });

  return grouped;
};

export const sortGroupKeys = (keys: string[]): string[] => {
  return keys.sort((a, b) => {
    return compareDesc(
      parse(a, 'yyyy-MM-dd', new Date()),
      parse(b, 'yyyy-MM-dd', new Date()),
    );
  });
};
