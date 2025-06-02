import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { formatInTimeZone } from 'date-fns-tz';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getInitials(name: string) {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('');
}

export function formatDate(
  date: string,
  format: string = 'dd/MM/yyyy',
  timeZone: string = 'UTC',
) {
  return formatInTimeZone(new Date(date), timeZone, format);
}
