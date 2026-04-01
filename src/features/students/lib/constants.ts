import { UserStatus } from '@/types/api';

/**
 * Todas as opções de status de estudante (usando UserStatus)
 */
export const STUDENT_STATUS_OPTIONS = [
  { value: UserStatus.ACCOUNT_CREATED, label: 'Conta criada' },
  { value: UserStatus.EMAIL_VALIDATED, label: 'E-mail validado' },
  { value: UserStatus.ONBOARDING_STARTED, label: 'Onboarding iniciado' },
  { value: UserStatus.ACTIVE, label: 'Ativo' },
  { value: UserStatus.INACTIVE, label: 'Inativo' },
] as const;

/**
 * Mapeamento de status para variantes de badge
 */
export const STUDENT_STATUS_BADGE_VARIANTS = {
  [UserStatus.ACCOUNT_CREATED]: 'secondary',
  [UserStatus.EMAIL_VALIDATED]: 'warning',
  [UserStatus.ONBOARDING_STARTED]: 'warning',
  [UserStatus.ACTIVE]: 'success',
  [UserStatus.INACTIVE]: 'destructive',
} as const;

/**
 * Mapeamento de status para labels em português
 */
export const STUDENT_STATUS_LABELS = {
  [UserStatus.ACCOUNT_CREATED]: 'Conta criada',
  [UserStatus.EMAIL_VALIDATED]: 'E-mail validado',
  [UserStatus.ONBOARDING_STARTED]: 'Onboarding iniciado',
  [UserStatus.ACTIVE]: 'Ativo',
  [UserStatus.INACTIVE]: 'Inativo',
} as const;
