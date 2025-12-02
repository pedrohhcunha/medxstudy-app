import { z } from 'zod';

export const studentFiltersFormSchema = z.object({
  fullName: z.string().optional(),
  email: z.string().optional(),
  university: z.string().optional(),
  phone: z.string().optional(),
  state: z.string().optional(),
  createdAt: z.string().optional(),
});

export type StudentFiltersFormValues = z.infer<typeof studentFiltersFormSchema>;
