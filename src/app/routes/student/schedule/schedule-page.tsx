import { ContentLayout } from '@/components/layouts';
import { CreateEvent } from '@/features/schedule/components/create-event';
import { ScheduleView } from '@/features/schedule/components/schedule-view';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useIsMobile } from '@/hooks/use-mobile';

export type CalendarViewMode = 'day' | 'week' | 'month';

const ScheduleRoute = () => {
  const [viewMode, setViewMode] = useState<CalendarViewMode>('month');
  const isMobile = useIsMobile();

  return (
    <ContentLayout
      title='Agenda'
      rightContent={
        <div className='flex items-center gap-2 min-w-0'>
          <div className='min-w-0'>
            {isMobile ? (
              <Select
                value={viewMode}
                onValueChange={(value) =>
                  setViewMode(value as CalendarViewMode)
                }
              >
                <SelectTrigger
                  size='sm'
                  className='!h-8 min-w-[104px] px-2.5 text-xs'
                >
                  <SelectValue placeholder='Visualização' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='day'>Dia</SelectItem>
                  <SelectItem value='week'>Semana</SelectItem>
                  <SelectItem value='month'>Mês</SelectItem>
                </SelectContent>
              </Select>
            ) : (
              <div className='inline-flex rounded-lg border bg-muted/30 p-0.5'>
                <Button
                  variant={viewMode === 'day' ? 'primary' : 'ghost'}
                  size='sm'
                  onClick={() => setViewMode('day')}
                  className='h-8 px-3 text-xs'
                >
                  Dia
                </Button>
                <Button
                  variant={viewMode === 'week' ? 'primary' : 'ghost'}
                  size='sm'
                  onClick={() => setViewMode('week')}
                  className='h-8 px-3 text-xs'
                >
                  Semana
                </Button>
                <Button
                  variant={viewMode === 'month' ? 'primary' : 'ghost'}
                  size='sm'
                  onClick={() => setViewMode('month')}
                  className='h-8 px-3 text-xs'
                >
                  Mês
                </Button>
              </div>
            )}
          </div>
          <CreateEvent compactTrigger={isMobile} />
        </div>
      }
    >
      <ScheduleView viewMode={viewMode} />
    </ContentLayout>
  );
};

export default ScheduleRoute;
