import { ContentLayout } from '@/components/layouts';
import { CreateNote } from '@/features/notes/components/create-note';
import { NoteFilters } from '@/features/notes/components/note-filters';
import { NoteList } from '@/features/notes/components/notes-list';

const UsersRoute = () => {
  return (
    <ContentLayout
      title='Anotações'
      rightContent={
        <>
          <NoteFilters />
          <CreateNote />
        </>
      }
    >
      <NoteList />
    </ContentLayout>
  );
};

export default UsersRoute;
