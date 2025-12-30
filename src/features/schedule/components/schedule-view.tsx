import { Calendar01Icon, ListSettingIcon } from 'hugeicons-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { ScheduleCalendar } from './schedule-calendar';
import { ScheduleList } from './schedule-list';

type ViewMode = 'list' | 'calendar';

export const ScheduleView = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('list');

  return (
    <div className='space-y-4'>
      {/* Toggle de visualização */}
      <div className='flex justify-start'>
        <div className='inline-flex rounded-lg border p-1 bg-muted'>
          <Button
            variant={viewMode === 'list' ? 'default' : 'ghost'}
            size='sm'
            onClick={() => setViewMode('list')}
            className='h-7 px-2'
          >
            <span className='flex items-center gap-1.5'>
              <ListSettingIcon className='h-3.5 w-3.5' />
              <span className='text-xs'>Lista</span>
            </span>
          </Button>
          <Button
            variant={viewMode === 'calendar' ? 'default' : 'ghost'}
            size='sm'
            onClick={() => setViewMode('calendar')}
            className='h-7 px-2'
          >
            <span className='flex items-center gap-1.5'>
              <Calendar01Icon className='h-3.5 w-3.5' />
              <span className='text-xs'>Calendário</span>
            </span>
          </Button>
        </div>
      </div>

      {/* Conteúdo baseado no modo de visualização */}
      {viewMode === 'list' ? <ScheduleList /> : <ScheduleCalendar />}
    </div>
  );
};
