import { ContentLayout } from '@/components/layouts';
import { useUser } from '@/lib/auth';
import { UserStatus } from '@/types/api';
import {
  RecentNotes,
  RecentChats,
  CombinedStatistics,
  MotivationalQuoteBanner,
  CalendarCard,
  ChatModeChart,
} from '@/features/student/components';
import { ResumeOnboardingCard } from './resume-onboarding-card';

export default function DashboardRoute() {
  const { data: user } = useUser();

  return (
    <ContentLayout title='Dashboard'>
      <div className='flex flex-col gap-6 p-6 bg-linear-to-br from-background via-background to-muted/20'>
        {user?.status === UserStatus.ONBOARDING_STARTED && (
          <ResumeOnboardingCard user={user} />
        )}

        <div className='grid grid-cols-1 lg:grid-cols-3 lg:auto-rows-min gap-6'>
          {/* Frase Motivacional */}
          <div className='lg:col-span-2'>
            <MotivationalQuoteBanner />
          </div>

          {/* Calendário */}
          <div className='lg:col-span-1 lg:row-span-2'>
            <CalendarCard />
          </div>

          {/* Estatísticas */}
          <div className='lg:col-span-2'>
            <CombinedStatistics />
          </div>
        </div>

        <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
          {/* Últimos Resumos */}
          <div className='lg:col-span-1'>
            <RecentNotes />
          </div>

          {/* Últimos Chats */}
          <div className='lg:col-span-1'>
            <RecentChats />
          </div>

          {/* Gráfico de Modos de Chat */}
          <div className='lg:col-span-1'>
            <ChatModeChart />
          </div>
        </div>
      </div>
    </ContentLayout>
  );
}
