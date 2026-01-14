import { queryOptions, useQuery } from '@tanstack/react-query';

import { api } from '@/lib/api-client';
import type { QueryConfig } from '@/lib/react-query';

export type StudentStats = {
  totalChats: number;
  totalNotes: number;
  totalAgendaItems: number;
};

export type RecentNote = {
  _id: string;
  title: string;
  content: string;
  createdAt: string;
};

export type RecentChat = {
  _id: string;
  title: string;
  lastMessage?: string;
  updatedAt: string;
};

export type ChatModeUsage = {
  mode: 'THINK' | 'TEST' | 'SIM';
  count: number;
  percentage: number;
};

export type WeekEvent = {
  _id: string;
  title: string;
  description?: string;
  startTime: string;
  endTime: string;
  location?: string;
};

export type StudentDashboard = {
  stats: StudentStats;
  recentNotes: RecentNote[];
  recentChats: RecentChat[];
  chatModeUsage: ChatModeUsage[];
  weekEvents: WeekEvent[];
};

export const getStudentDashboard = async (): Promise<{
  data: StudentDashboard;
}> => {
  return api.get('/dashboard/student');
};

export const getStudentDashboardQueryOptions = () => {
  return queryOptions({
    queryKey: ['student-dashboard'],
    queryFn: getStudentDashboard,
  });
};

type UseStudentDashboardOptions = {
  queryConfig?: QueryConfig<typeof getStudentDashboardQueryOptions>;
};

export const useStudentDashboard = ({
  queryConfig,
}: UseStudentDashboardOptions = {}) => {
  return useQuery({
    ...getStudentDashboardQueryOptions(),
    ...queryConfig,
  });
};
