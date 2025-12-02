import { ContentLayout } from '@/components/layouts';
import { CreateEvent } from '@/features/schedule/components/create-event';
import { ScheduleFilters } from '@/features/schedule/components/schedule-filters';
import { ScheduleView } from '@/features/schedule/components/schedule-view';

const ScheduleRoute = () => {
  return (
    <ContentLayout
      title='Agenda'
      rightContent={
        <>
          <ScheduleFilters />
          <CreateEvent />
        </>
      }
    >
      <ScheduleView />
    </ContentLayout>
  );
};

export default ScheduleRoute;
