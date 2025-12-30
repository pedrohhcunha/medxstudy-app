import { ContentLayout } from '@/components/layouts';
import { CreateEvent } from '@/features/schedule/components/create-event';
import { ScheduleView } from '@/features/schedule/components/schedule-view';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

export type CalendarViewMode = 'day' | 'week' | 'month' | 'year';

const ScheduleRoute = () => {
  const [viewMode, setViewMode] = useState<CalendarViewMode>('month');

  return (
    <ContentLayout
      title='Agenda'
      rightContent={
        <div className='flex items-center gap-2'>
          <div className='inline-flex rounded-lg border bg-muted/30 p-0.5'>
            <Button
              variant={viewMode === 'day' ? 'default' : 'ghost'}
              size='sm'
              onClick={() => setViewMode('day')}
              className='h-8 px-3 text-xs'
            >
              Dia
            </Button>
            <Button
              variant={viewMode === 'week' ? 'default' : 'ghost'}
              size='sm'
              onClick={() => setViewMode('week')}
              className='h-8 px-3 text-xs'
            >
              Semana
            </Button>
            <Button
              variant={viewMode === 'month' ? 'default' : 'ghost'}
              size='sm'
              onClick={() => setViewMode('month')}
              className='h-8 px-3 text-xs'
            >
              Mês
            </Button>
            <Button
              variant={viewMode === 'year' ? 'default' : 'ghost'}
              size='sm'
              onClick={() => setViewMode('year')}
              className='h-8 px-3 text-xs'
            >
              Ano
            </Button>
          </div>
          <CreateEvent />
        </div>
      }
    >
      <ScheduleView viewMode={viewMode} />
    </ContentLayout>
  );
};

export default ScheduleRoute;
