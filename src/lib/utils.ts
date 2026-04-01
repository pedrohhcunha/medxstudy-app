import { Role, UserStatus } from '@/types/api';
import { clsx, type ClassValue } from 'clsx';
import { formatInTimeZone } from 'date-fns-tz';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getInitials(name: string) {
  const words = name
    .trim()
    .split(' ')
    .filter((w) => w.length > 0);
  if (words.length === 0) return '';
  if (words.length === 1) return words[0][0].toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

export function formatDate(
  date: string,
  format: string = 'dd/MM/yyyy',
  timeZone: string = 'UTC',
) {
  return formatInTimeZone(new Date(date), timeZone, format);
}

//Formata uma data/hora para exibir apenas o horário (HH:mm)
export const formatTime = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
  });
};

export function formatPhone(str: string | undefined | null) {
  if (!str) return 'Não informado';
  return str
    .replace(/\D/g, '')
    .replace(
      /(?:(^\+\d{2})?)(?:([1-9]{2})|([0-9]{3})?)(\d{4,5})(\d{4})/,
      (_, country, ddd, dddWithZero, prefixTel, suffixTel) => {
        if (country)
          return `${country} (${ddd || dddWithZero}) ${prefixTel}-${suffixTel}`;
        if (ddd || dddWithZero)
          return `(${ddd || dddWithZero}) ${prefixTel}-${suffixTel}`;
        if (prefixTel && suffixTel) return `${prefixTel}-${suffixTel}`;
        return str;
      },
    );
}

// function to get only the first and last word of a string
export function getFirstAndLastWord(name: string) {
  const words = name.split(' ');
  if (words.length <= 2) return name;
  return `${words[0]} ${words[words.length - 1]}`;
}

export function getRoleLabel(role: Role) {
  switch (role) {
    case Role.ADMINISTRATOR:
      return 'Administrador';
    case Role.USER:
      return 'Usuário';
    case Role.STUDENT:
      return 'Estudante';
    default:
      return role;
  }
}

export function getStatusLabel(status: UserStatus) {
  switch (status) {
    case UserStatus.ACCOUNT_CREATED:
      return 'Conta criada';
    case UserStatus.EMAIL_VALIDATED:
      return 'E-mail validado';
    case UserStatus.ONBOARDING_STARTED:
      return 'Onboarding iniciado';
    case UserStatus.ACTIVE:
      return 'Ativo';
    case UserStatus.INACTIVE:
      return 'Inativo';
    default:
      return 'Desconhecido';
  }
}

// Convert dd/MM/yyyy to yyyy-MM-dd
export function convertDateToISO(dateString: string): string {
  if (!dateString || dateString.length !== 10) return dateString;
  const parts = dateString.split('/');
  if (parts.length === 3) {
    const [day, month, year] = parts;
    return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
  }
  return dateString;
}

export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
}

// Convert yyyy-MM-dd to dd/MM/yyyy
export function convertDateFromISO(dateString: string): string {
  if (!dateString || dateString.length !== 10) return dateString;
  const parts = dateString.split('-');
  if (parts.length === 3) {
    const [year, month, day] = parts;
    return `${day.padStart(2, '0')}/${month.padStart(2, '0')}/${year}`;
  }
  return dateString;
}
