import type { Entity } from '@/types/api';

export type Waitlist = Entity<{
  fullName: string;
  email: string;
  whatsapp: string;
  university: string;
  currentPeriod: string;
  biggestChallenge?: string;
  updatedAt?: string;
  deletedAt?: string;
}>;
