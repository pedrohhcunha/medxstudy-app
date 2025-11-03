import { ContentLayout } from '@/components/layouts';
import { CreateNote } from '@/features/notes/components/create-note';
import { NoteFilters } from '@/features/notes/components/note-filters';
import { NoteList } from '@/features/notes/components/notes-list';
import { useFilterParams } from '@/hooks/use-filter-params';

const UsersRoute = () => {
  const { handleFiltersChange, initialFilters } = useFilterParams();

  return (
    <ContentLayout
      title='Anotações'
      rightContent={
        <>
          <NoteFilters
            onFiltersChange={handleFiltersChange}
            initialFilters={initialFilters}
          />
          <CreateNote />
        </>
      }
    >
      <NoteList />
    </ContentLayout>
  );
};

export default UsersRoute;
