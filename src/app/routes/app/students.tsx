import { QueryClient } from '@tanstack/react-query';

import { ContentLayout } from '@/components/layouts';
import { getStudentsQueryOptions } from '@/features/students/api/get-students';
import { StudentsList } from '@/features/students/components/students-list';
import { ExportStudents } from '@/features/students/components/export-students';
import { StudentFilters } from '@/features/students/components/student-filters';
import { useFilterParams } from '@/hooks/use-filter-params';

export const clientLoader =
  (queryClient: QueryClient) =>
  async ({ request }: { request: Request }) => {
    try {
      const url = new URL(request.url);
      const page = Number(url.searchParams.get('page')) || 1;

      const query = getStudentsQueryOptions({ page });

      const data =
        queryClient.getQueryData(query.queryKey) ??
        (await queryClient.fetchQuery(query));

      if (!data) {
        throw new Error('Failed to fetch students data');
      }

      return data;
    } catch (error) {
      console.error('Error in students loader:', error);
      throw error;
    }
  };

const StudentsRoute = () => {
  const { handleFiltersChange, initialFilters } = useFilterParams();

  return (
    <ContentLayout
      title='Estudantes'
      rightContent={
        <>
          <StudentFilters
            onFiltersChange={handleFiltersChange}
            initialFilters={initialFilters}
          />
          <ExportStudents />
        </>
      }
    >
      <StudentsList />
    </ContentLayout>
  );
};

export default StudentsRoute;
