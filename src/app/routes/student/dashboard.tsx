import { ContentLayout } from '@/components/layouts';
import {
  RecentNotes,
  RecentChats,
  CombinedStatistics,
  MotivationalQuoteBanner,
  CalendarCard,
  UsageTimeChart,
  ChatModeChart,
} from '@/features/student/components';

export default function DashboardRoute() {
  return (
    <ContentLayout title='Dashboard'>
      <div
        className='grid gap-6 p-4'
        style={{
          gridTemplateColumns: 'repeat(3, 1fr)',
          gridTemplateAreas: `
            "motivational motivational calendar"
            "chart chart calendar"
            "chart chart statistics"
            "notes chats chat-mode"
          `,
        }}
      >
        {/* Frase Motivacional */}
        <div style={{ gridArea: 'motivational' }}>
          <MotivationalQuoteBanner />
        </div>

        {/* Calendário */}
        <div style={{ gridArea: 'calendar' }}>
          <CalendarCard />
        </div>

        {/* Gráfico de Tempo de Uso */}
        <div style={{ gridArea: 'chart' }}>
          <UsageTimeChart />
        </div>

        {/* Estatísticas */}
        <div style={{ gridArea: 'statistics' }}>
          <CombinedStatistics />
        </div>

        {/* Gráfico de Modos de Chat */}
        <div style={{ gridArea: 'chat-mode' }}>
          <ChatModeChart />
        </div>

        {/* Últimas Notas */}
        <div style={{ gridArea: 'notes' }}>
          <RecentNotes />
        </div>

        {/* Últimos Chats */}
        <div style={{ gridArea: 'chats' }}>
          <RecentChats />
        </div>
      </div>
    </ContentLayout>
  );
}
