import { QueryClient } from '@tanstack/react-query';
import { ContentLayout } from '@/components/layouts';
import { Spinner } from '@/components/ui/spinner';
import {
  useDashboardStats,
  getDashboardStatsQueryOptions,
} from '@/features/dashboard/api/get-dashboard-stats';
import { KeyMetricsCards } from '@/features/dashboard/components/key-metrics-cards';
import { RecentUsersCard } from '@/features/dashboard/components/recent-users-card';
import { UsersGrowthChart } from '@/features/dashboard/components/users-growth-chart';
import { ChatModeChart } from '@/features/dashboard/components/chat-mode-chart';
import { ContentStatsCards } from '@/features/dashboard/components/content-stats-cards';
import { AdditionalMetrics } from '@/features/dashboard/components/additional-metrics';

export const clientLoader = (queryClient: QueryClient) => async () => {
  try {
    const query = getDashboardStatsQueryOptions();
    const data =
      queryClient.getQueryData(query.queryKey) ??
      (await queryClient.fetchQuery(query));

    if (!data) {
      throw new Error('Failed to fetch dashboard stats');
    }

    return data;
  } catch (error) {
    console.error('Error in dashboard loader:', error);
    throw error;
  }
};

const DashboardRoute = () => {
  const { data, isLoading, isError } = useDashboardStats();

  if (isLoading) {
    return (
      <ContentLayout title='Dashboard'>
        <div className='flex items-center justify-center min-h-96'>
          <Spinner size='lg' />
        </div>
      </ContentLayout>
    );
  }

  if (isError || !data) {
    return (
      <ContentLayout title='Dashboard'>
        <div className='flex items-center justify-center min-h-96'>
          <div className='text-center space-y-2'>
            <p className='text-lg font-semibold text-destructive'>
              Erro ao carregar dados do dashboard
            </p>
            <p className='text-sm text-muted-foreground'>
              Tente novamente mais tarde
            </p>
          </div>
        </div>
      </ContentLayout>
    );
  }

  const stats = data.data;

  return (
    <ContentLayout title='Dashboard'>
      <div className='flex flex-col gap-6 p-6 bg-linear-to-br from-background via-background to-muted/20'>
        {/* Métricas Chave */}
        <KeyMetricsCards data={stats.keyMetrics} isLoading={isLoading} />

        {/* Grid Principal */}
        <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
          {/* Gráfico de Crescimento - 2 colunas */}
          <div className='lg:col-span-2'>
            <UsersGrowthChart
              data={stats.usersOverTime}
              isLoading={isLoading}
            />
          </div>

          {/* Usuários Recentes - 1 coluna */}
          <div className='lg:col-span-1'>
            <RecentUsersCard users={stats.recentUsers} isLoading={isLoading} />
          </div>
        </div>

        {/* Estatísticas de Conteúdo */}
        <ContentStatsCards data={stats.contentStats} isLoading={isLoading} />

        {/* Gráfico de Modos de Chat */}
        <ChatModeChart data={stats.chatModeStats} isLoading={isLoading} />

        {/* Métricas Adicionais */}
        <AdditionalMetrics
          revenueByPlan={stats.revenueByPlan}
          engagement={stats.engagementMetrics}
          isLoading={isLoading}
        />
      </div>
    </ContentLayout>
  );
};

export default DashboardRoute;
