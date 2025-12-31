import { z } from 'zod';

export const studentFiltersFormSchema = z.object({
  status: z.array(z.string()).optional(),
  university: z.string().optional(),
  state: z.string().optional(),
  createdAtFrom: z.string().optional(),
  createdAtTo: z.string().optional(),
});

export type StudentFiltersFormValues = z.infer<typeof studentFiltersFormSchema>;
