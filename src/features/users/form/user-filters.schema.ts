import { z } from 'zod';

export const userFiltersFormSchema = z.object({
  role: z.array(z.string()).optional(),
  status: z.array(z.string()).optional(),
  createdAtFrom: z.string().optional(),
  createdAtTo: z.string().optional(),
});

export type UserFiltersFormValues = z.infer<typeof userFiltersFormSchema>;
