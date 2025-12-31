import { z } from 'zod';

export const faqFiltersFormSchema = z.object({
  createdAtFrom: z.string().optional(),
  createdAtTo: z.string().optional(),
});

export type FaqFiltersFormValues = z.infer<typeof faqFiltersFormSchema>;
