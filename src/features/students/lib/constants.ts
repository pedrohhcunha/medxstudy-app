import { UserStatus } from '@/types/api';

/**
 * Todas as opções de status de estudante (usando UserStatus)
 */
export const STUDENT_STATUS_OPTIONS = [
  { value: UserStatus.ACTIVE, label: 'Ativo' },
  { value: UserStatus.INACTIVE, label: 'Inativo' },
  { value: UserStatus.ONBOARDING, label: 'Em Onboarding' },
] as const;

/**
 * Mapeamento de status para variantes de badge
 */
export const STUDENT_STATUS_BADGE_VARIANTS = {
  [UserStatus.ACTIVE]: 'success',
  [UserStatus.INACTIVE]: 'destructive',
  [UserStatus.ONBOARDING]: 'warning',
} as const;

/**
 * Mapeamento de status para labels em português
 */
export const STUDENT_STATUS_LABELS = {
  [UserStatus.ACTIVE]: 'Ativo',
  [UserStatus.INACTIVE]: 'Inativo',
  [UserStatus.ONBOARDING]: 'Em Onboarding',
} as const;
