import { Role, UserStatus } from '@/types/api';

/**
 * Roles que não são estudantes (para uso em formulários e filtros)
 */
export const NON_STUDENT_ROLES = [Role.ADMINISTRATOR, Role.USER] as const;

/**
 * Todas as opções de status de usuário
 */
export const USER_STATUS_OPTIONS = [
  { value: UserStatus.ACTIVE, label: 'Ativo' },
  { value: UserStatus.INACTIVE, label: 'Inativo' },
  { value: UserStatus.ONBOARDING, label: 'Em Onboarding' },
] as const;

/**
 * Mapeamento de status para variantes de badge
 */
export const USER_STATUS_BADGE_VARIANTS = {
  [UserStatus.ACTIVE]: 'success',
  [UserStatus.INACTIVE]: 'destructive',
  [UserStatus.ONBOARDING]: 'warning',
} as const;

/**
 * Mapeamento de status para labels em português
 */
export const USER_STATUS_LABELS = {
  [UserStatus.ACTIVE]: 'Ativo',
  [UserStatus.INACTIVE]: 'Inativo',
  [UserStatus.ONBOARDING]: 'Em Onboarding',
} as const;
