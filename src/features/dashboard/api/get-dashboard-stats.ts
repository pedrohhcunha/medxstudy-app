import { useQuery, queryOptions } from '@tanstack/react-query';

// import { api } from '@/lib/api-client';
import { type QueryConfig } from '@/lib/react-query';

export interface KeyMetrics {
  mrr: number;
  mrrGrowth: number;
  totalRevenue: number;
  activeSubscriptions: number;
  subscriptionGrowth: number;
  totalUsers: number;
  userGrowth: number;
  churnRate: number;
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

export interface RevenueByPlan {
  planType: string;
  revenue: number;
  subscribers: number;
  percentage: number;
}

export interface EngagementMetrics {
  dailyActiveUsers: number;
  weeklyActiveUsers: number;
  monthlyActiveUsers: number;
  averageSessionDuration: number;
  averageActionsPerSession: number;
}

export interface DashboardStats {
  keyMetrics: KeyMetrics;
  recentUsers: RecentUser[];
  usersOverTime: UsersOverTime[];
  chatModeStats: ChatModeStats[];
  contentStats: ContentStats;
  revenueByPlan: RevenueByPlan[];
  engagementMetrics: EngagementMetrics;
}

// Dados fictícios para desenvolvimento - Remover quando o backend estiver pronto
const mockDashboardStats: DashboardStats = {
  keyMetrics: {
    mrr: 45280,
    mrrGrowth: 15.3,
    totalRevenue: 542340,
    activeSubscriptions: 892,
    subscriptionGrowth: 12.8,
    totalUsers: 1248,
    userGrowth: 18.5,
    churnRate: 3.2,
  },
  recentUsers: [
    {
      _id: '1',
      fullName: 'Maria Silva',
      email: 'maria.silva@example.com',
      createdAt: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
      plan: 'Premium',
    },
    {
      _id: '2',
      fullName: 'João Santos',
      email: 'joao.santos@example.com',
      createdAt: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
      plan: 'Básico',
    },
    {
      _id: '3',
      fullName: 'Ana Costa',
      email: 'ana.costa@example.com',
      createdAt: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
      plan: 'Premium',
    },
    {
      _id: '4',
      fullName: 'Pedro Oliveira',
      email: 'pedro.oliveira@example.com',
      createdAt: new Date(Date.now() - 1000 * 60 * 180).toISOString(),
      plan: 'Enterprise',
    },
    {
      _id: '5',
      fullName: 'Carla Ferreira',
      email: 'carla.ferreira@example.com',
      createdAt: new Date(Date.now() - 1000 * 60 * 240).toISOString(),
      plan: 'Básico',
    },
  ],
  usersOverTime: Array.from({ length: 30 }, (_, i) => ({
    date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000)
      .toISOString()
      .split('T')[0],
    users: 1000 + Math.floor(Math.random() * 250) + i * 8,
    activeUsers: 750 + Math.floor(Math.random() * 150) + i * 5,
  })),
  chatModeStats: [
    { mode: 'SIM', count: 6847, percentage: 44.4 },
    { mode: 'TEST', count: 5234, percentage: 33.9 },
    { mode: 'THINK', count: 3351, percentage: 21.7 },
  ],
  contentStats: {
    totalChats: 15432,
    totalNotes: 8947,
    totalAgendaItems: 4523,
    averageChatsPerUser: 12.4,
    averageNotesPerUser: 7.2,
    averageAgendaPerUser: 3.6,
  },
  revenueByPlan: [
    { planType: 'Básico', revenue: 13800, subscribers: 345, percentage: 30.5 },
    { planType: 'Premium', revenue: 24720, subscribers: 412, percentage: 54.6 },
    {
      planType: 'Enterprise',
      revenue: 6760,
      subscribers: 135,
      percentage: 14.9,
    },
  ],
  engagementMetrics: {
    dailyActiveUsers: 342,
    weeklyActiveUsers: 856,
    monthlyActiveUsers: 1089,
    averageSessionDuration: 28.5,
    averageActionsPerSession: 15.3,
  },
};

export const getDashboardStats = async (): Promise<{
  data: DashboardStats;
}> => {
  // Simulando delay de rede
  await new Promise((resolve) => setTimeout(resolve, 800));

  // Retornando dados fictícios
  return { data: mockDashboardStats };

  // TODO: Descomentar quando o backend estiver pronto
  // return api.get('/admin/dashboard/stats');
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
  return useQuery({
    ...getDashboardStatsQueryOptions(),
    ...queryConfig,
  });
};
