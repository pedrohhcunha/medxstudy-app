import { ContentLayout } from '@/components/layouts';
import {
  RecentNotes,
  RecentChats,
  CombinedStatistics,
  MotivationalQuoteBanner,
  CalendarCard,
  ChatModeChart,
} from '@/features/student/components';

export default function DashboardRoute() {
  return (
    <ContentLayout title='Dashboard'>
      <div className='grid gap-4 md:grid-cols-2 lg:grid-cols-3'>
        {/* Frase Motivacional */}
        <div className='lg:col-span-2 lg:row-span-1'>
          <MotivationalQuoteBanner />
        </div>

        {/* Calendário */}
        <div className='lg:col-span-1 lg:row-span-2'>
          <CalendarCard />
        </div>

        {/* Estatísticas */}
        <div className='lg:col-span-2 lg:row-span-1'>
          <CombinedStatistics />
        </div>

        {/* Últimas Notas */}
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
    </ContentLayout>
  );
}
