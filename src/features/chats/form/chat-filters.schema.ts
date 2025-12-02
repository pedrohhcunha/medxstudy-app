import { z } from 'zod';

export const chatFiltersFormSchema = z.object({
  title: z.string().optional(),
});

export type ChatFiltersFormValues = z.infer<typeof chatFiltersFormSchema>;
