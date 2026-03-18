import { ScheduleCalendar } from './schedule-calendar';
import type { CalendarViewMode } from '@/app/routes/student/schedule/schedule-page';

type ScheduleViewProps = {
  viewMode: CalendarViewMode;
};

export const ScheduleView = ({ viewMode }: ScheduleViewProps) => {
  return (
    <div className='h-full pt-4'>
      <ScheduleCalendar viewMode={viewMode} />
    </div>
  );
};
