import { ContentLayout } from '@/components/layouts';
import { CreateEvent } from '@/features/schedule/components/create-event';
import { ScheduleFilters } from '@/features/schedule/components/schedule-filters';
import { ScheduleView } from '@/features/schedule/components/schedule-view';
import { useFilterParams } from '@/hooks/use-filter-params';

const ScheduleRoute = () => {
  const { handleFiltersChange, initialFilters } = useFilterParams();

  return (
    <ContentLayout
      title='Agenda'
      rightContent={
        <>
          <ScheduleFilters
            onFiltersChange={handleFiltersChange}
            initialFilters={initialFilters}
          />
          <CreateEvent />
        </>
      }
    >
      <ScheduleView />
    </ContentLayout>
  );
};

export default ScheduleRoute;
