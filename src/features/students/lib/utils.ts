import type { UserStatus } from '@/types/api';
import { STUDENT_STATUS_LABELS } from './constants';

/**
 * Retorna o label em português para um status de estudante
 */
export const getStudentStatusLabel = (status: UserStatus): string => {
  return STUDENT_STATUS_LABELS[status] || 'Desconhecido';
};

/**
 * Faz o parsing de filtros de estudantes da URL
 */
export const parseStudentFilters = (filtersParam: string | null) => {
  if (!filtersParam) return {};

  try {
    return JSON.parse(filtersParam);
  } catch (error) {
    console.error('Erro ao fazer parsing dos filtros:', error);
    return {};
  }
};
