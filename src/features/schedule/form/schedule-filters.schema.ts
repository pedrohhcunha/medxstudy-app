import { z } from 'zod';

export const scheduleFiltersFormSchema = z.object({
  title: z.string().optional(),
  location: z.string().optional(),
});

export type ScheduleFiltersFormValues = z.infer<
  typeof scheduleFiltersFormSchema
>;
