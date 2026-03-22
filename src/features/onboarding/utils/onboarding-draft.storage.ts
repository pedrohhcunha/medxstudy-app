import { type OnboardingFormValues } from '../components/onboarding-flow-step-content';

const DRAFT_PREFIX = 'onboarding-draft-v1';

export type OnboardingDraft = {
  step: number;
  pendingGoogleConnect?: boolean;
  data: Partial<OnboardingFormValues>;
  updatedAt: number;
};

const getKey = (studentId: string) => `${DRAFT_PREFIX}:${studentId}`;

export const saveOnboardingDraft = (
  studentId: string,
  draft: OnboardingDraft,
) => {
  try {
    sessionStorage.setItem(getKey(studentId), JSON.stringify(draft));
  } catch {
    // ignore storage failures
  }
};

export const loadOnboardingDraft = (
  studentId: string,
): OnboardingDraft | null => {
  try {
    const raw = sessionStorage.getItem(getKey(studentId));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as OnboardingDraft;
    if (!parsed || typeof parsed !== 'object') return null;
    return parsed;
  } catch {
    return null;
  }
};

export const clearOnboardingDraft = (studentId: string) => {
  try {
    sessionStorage.removeItem(getKey(studentId));
  } catch {
    // ignore storage failures
  }
};
