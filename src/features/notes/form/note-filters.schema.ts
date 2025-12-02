import { z } from 'zod';

export const noteFiltersFormSchema = z.object({
  title: z.string().optional(),
});

export type NoteFiltersFormValues = z.infer<typeof noteFiltersFormSchema>;
