import { QueryClient } from '@tanstack/react-query';
import { Search01Icon, CancelCircleIcon } from 'hugeicons-react';
import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router';

import { ContentLayout } from '@/components/layouts';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  CreateUser,
  ExportUsers,
  getUsersQueryOptions,
  UserFilters,
  UsersList,
} from '@/features/users';

export const clientLoader =
  (queryClient: QueryClient) =>
  async ({ request }: { request: Request }) => {
    try {
      const url = new URL(request.url);
      const page = Number(url.searchParams.get('page')) || 1;

      const query = getUsersQueryOptions({ page });

      const data =
        queryClient.getQueryData(query.queryKey) ??
        (await queryClient.fetchQuery(query));

      if (!data) {
        throw new Error('Failed to fetch users data');
      }

      return data;
    } catch (error) {
      console.error('Error in users loader:', error);
      throw error;
    }
  };

const UsersRoute = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchValue, setSearchValue] = useState(
    searchParams.get('search') || '',
  );

  useEffect(() => {
    setSearchValue(searchParams.get('search') || '');
  }, [searchParams]);

  const handleSearch = (value: string) => {
    setSearchParams(
      (prev) => {
        if (value.trim()) {
          prev.set('search', value.trim());
          prev.set('page', '1');
        } else {
          prev.delete('search');
          prev.delete('page');
        }
        return prev;
      },
      { replace: true },
    );
  };

  const handleClearSearch = () => {
    setSearchValue('');
    setSearchParams(
      (prev) => {
        prev.delete('search');
        prev.delete('page');
        return prev;
      },
      { replace: true },
    );
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch(searchValue);
    }
  };

  return (
    <ContentLayout
      title='Gerenciamento de Usuários'
      rightContent={
        <div className='flex items-center gap-2'>
          <div className='relative'>
            <Search01Icon className='absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground' />
            <Input
              type='text'
              placeholder='Buscar por nome ou e-mail...'
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              onKeyDown={handleKeyDown}
              className='pl-9 pr-9 w-75'
            />
            {searchValue && (
              <Button
                variant='ghost'
                size='icon-xs'
                onClick={handleClearSearch}
                className='absolute right-1 top-1/2 -translate-y-1/2'
              >
                <CancelCircleIcon className='size-4' />
              </Button>
            )}
          </div>
          <UserFilters />
          <ExportUsers />
          <CreateUser />
        </div>
      }
    >
      <div className='p-4'>
        <UsersList />
      </div>
    </ContentLayout>
  );
};

export default UsersRoute;
