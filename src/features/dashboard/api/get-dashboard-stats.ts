import { useQuery, queryOptions } from '@tanstack/react-query';

import { useUser } from '@/lib/auth';
import { api } from '@/lib/api-client';
import { type QueryConfig } from '@/lib/react-query';
import { Role } from '@/types/api';

export interface KeyMetrics {
  mrr: number;
  mrrGrowth: number;
  totalRevenue: number;
  activeSubscriptions: number;
  subscriptionGrowth: number;
  totalUsers: number;
  userGrowth: number;
}

export interface RecentUser {
  _id: string;
  fullName: string;
  email: string;
  avatar?: string;
  createdAt: string;
  plan?: string;
}

export interface UsersOverTime {
  date: string;
  users: number;
  activeUsers: number;
}

export interface ChatModeStats {
  mode: 'SIM' | 'TEST' | 'THINK';
  count: number;
  percentage: number;
}

export interface ContentStats {
  totalChats: number;
  totalNotes: number;
  totalAgendaItems: number;
  averageChatsPerUser: number;
  averageNotesPerUser: number;
  averageAgendaPerUser: number;
}

export interface DashboardStats {
  keyMetrics: KeyMetrics;
  recentUsers: RecentUser[];
  usersOverTime: UsersOverTime[];
  chatModeStats: ChatModeStats[];
  contentStats: ContentStats;
}

export const getDashboardStats = async (): Promise<{
  data: DashboardStats;
}> => {
  return api.get('/dashboard/admin/stats');
};

export const getDashboardStatsQueryOptions = () => {
  return queryOptions({
    queryKey: ['admin-dashboard-stats'],
    queryFn: getDashboardStats,
  });
};

type UseDashboardStatsOptions = {
  queryConfig?: QueryConfig<typeof getDashboardStatsQueryOptions>;
};

export const useDashboardStats = ({
  queryConfig,
}: UseDashboardStatsOptions = {}) => {
  const { data: user } = useUser();
  const enabled =
    user?.role === Role.ADMINISTRATOR && (queryConfig?.enabled ?? true);

  return useQuery({
    ...getDashboardStatsQueryOptions(),
    ...queryConfig,
    enabled,
  });
};
