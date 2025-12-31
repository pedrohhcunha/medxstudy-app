import type { UserStatus } from '@/types/api';
import { USER_STATUS_LABELS } from './constants';

/**
 * Retorna o label em português para um status de usuário
 */
export const getUserStatusLabel = (status: UserStatus): string => {
  return USER_STATUS_LABELS[status] || 'Desconhecido';
};

/**
 * Faz o parsing de filtros de usuários da URL
 */
export const parseUserFilters = (filtersParam: string | null) => {
  if (!filtersParam) return {};

  try {
    return JSON.parse(filtersParam);
  } catch (error) {
    console.error('Erro ao fazer parsing dos filtros:', error);
    return {};
  }
};
