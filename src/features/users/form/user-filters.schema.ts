import { z } from 'zod';

export const userFiltersFormSchema = z.object({
  fullName: z.string().optional(),
  email: z.string().optional(),
  role: z.string().optional(),
});

export type UserFiltersFormValues = z.infer<typeof userFiltersFormSchema>;
