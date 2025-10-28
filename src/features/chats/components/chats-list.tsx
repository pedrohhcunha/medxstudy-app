import { useNavigate, useSearchParams } from 'react-router';

import { Spinner } from '@/components/ui/spinner';
import { Table } from '@/components/ui/table';
import { formatDate } from '@/lib/utils';
import { useFilterParams } from '@/hooks/use-filter-params';

import { useChatSessions } from '../api/get-chat-sessions';
import { paths } from '@/config/paths';
import { useUser } from '@/lib/auth';

export const ChatSessionsList = () => {
  const { data: user } = useUser();
  const [searchParams] = useSearchParams();
  const { currentFilters } = useFilterParams();
  const navigate = useNavigate();

  const chatSessionsQuery = useChatSessions({
    page: Number(searchParams.get('page') ?? 1),
    filters: currentFilters ?? undefined,
  });

  if (chatSessionsQuery.isLoading) {
    return (
      <>
        <Spinner />
      </>
    );
  }

  if (chatSessionsQuery.isError) {
    console.error(chatSessionsQuery.error);
    return (
      <>
        <div>Houve um erro ao carregar os usuários.</div>
      </>
    );
  }

  const users = chatSessionsQuery.data?.data;
  const meta = chatSessionsQuery.data?.metadata;

  return (
    <>
      <Table
        onClick={(entry) => {
          navigate(
            paths.student.chatSession.getHref(user!.studentId!._id, entry._id),
          );
        }}
        data={users || []}
        columns={[
          {
            title: 'Título',
            field: 'title',
          },
          {
            title: 'Criado em',
            field: 'createdAt',
            breakpoint: 'lg',
            Cell: ({ entry: { createdAt } }) => {
              return <span>{formatDate(createdAt)}</span>;
            },
          },
        ]}
        pagination={{
          currentPage: Number(meta?.page ?? 1),
          totalPages: Math.ceil(
            Number(meta?.total ?? 0) / Number(meta?.limit ?? 10),
          ),
          rootUrl: '',
        }}
      />
    </>
  );
};
