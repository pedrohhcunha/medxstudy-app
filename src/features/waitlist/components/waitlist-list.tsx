import { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router';

import { Spinner } from '@/components/ui/spinner';
import { Table } from '@/components/ui/table';
import { EmptyState } from '@/components/ui/empty-state';
import { formatDate, formatPhone } from '@/lib/utils';
import { Search01Icon, UserMultiple02Icon } from 'hugeicons-react';

import { useWaitlist } from '../api/get-waitlist';
import { WaitlistViewDialog } from './waitlist-view-dialog';
import { WaitlistActions } from './waitlist-actions';
import type { Waitlist } from '../types';

export const WaitlistList = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [selectedWaitlist, setSelectedWaitlist] = useState<Waitlist | null>(
    null,
  );
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleItemsPerPageChange = (newLimit: number) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', '1');
    params.set('limit', newLimit.toString());
    navigate(`?${params.toString()}`);
  };

  const waitlistQuery = useWaitlist({
    page: Number(searchParams.get('page') ?? 1),
    limit: Number(searchParams.get('limit') ?? 10),
    search: searchParams.get('search') || undefined,
  });

  const handleView = (waitlist: Waitlist) => {
    setSelectedWaitlist(waitlist);
    setIsDialogOpen(true);
  };

  if (waitlistQuery.isLoading) {
    return (
      <div className='flex items-center justify-center min-h-96'>
        <Spinner size='lg' />
      </div>
    );
  }

  if (waitlistQuery.isError) {
    console.error(waitlistQuery.error);
    return (
      <div className='flex items-center justify-center min-h-96'>
        <div className='text-center space-y-2'>
          <p className='text-lg font-semibold text-destructive'>
            Erro ao carregar lista de espera
          </p>
          <p className='text-sm text-muted-foreground'>
            Tente novamente mais tarde
          </p>
        </div>
      </div>
    );
  }

  const waitlist = waitlistQuery.data?.data;
  const meta = waitlistQuery.data?.metadata;
  const hasSearch = searchParams.get('search');

  if (waitlist && waitlist.length === 0) {
    return (
      <EmptyState
        icon={
          hasSearch ? (
            <Search01Icon className='size-12' />
          ) : (
            <UserMultiple02Icon className='size-12' />
          )
        }
        title={
          hasSearch
            ? 'Nenhum registro encontrado'
            : 'Nenhuma inscrição na lista de espera'
        }
        description={
          hasSearch
            ? 'Tente ajustar os termos de busca para encontrar o que procura.'
            : 'Ainda não há inscrições na lista de espera.'
        }
      />
    );
  }

  return (
    <>
      <div className='space-y-4'>
        <Table
          data={waitlist || []}
          columns={[
            {
              title: 'Nome',
              field: 'fullName',
              Cell: ({ entry: { fullName, email } }) => {
                return (
                  <div className='flex flex-col'>
                    <span className='text-sm font-medium'>{fullName}</span>
                    <span className='text-xs text-muted-foreground'>
                      {email}
                    </span>
                  </div>
                );
              },
            },
            {
              title: 'Universidade',
              field: 'university',
              breakpoint: 'sm',
              Cell: ({ entry: { university, currentPeriod } }) => {
                return (
                  <div className='flex flex-col'>
                    <span className='text-sm'>{university}</span>
                    <span className='text-xs text-muted-foreground'>
                      {currentPeriod}
                    </span>
                  </div>
                );
              },
            },
            {
              title: 'WhatsApp',
              field: 'whatsapp',
              breakpoint: 'md',
              Cell: ({ entry: { whatsapp } }) => {
                return (
                  <span className='text-sm text-muted-foreground'>
                    {formatPhone(whatsapp)}
                  </span>
                );
              },
            },
            {
              title: 'Data de Inscrição',
              field: 'createdAt',
              breakpoint: 'lg',
              Cell: ({ entry: { createdAt } }) => {
                return (
                  <span className='text-sm text-muted-foreground'>
                    {formatDate(createdAt)}
                  </span>
                );
              },
            },
            {
              title: '',
              field: '_id',
              Cell: ({ entry: waitlist }) => {
                return (
                  <div className='flex gap-0 justify-end items-center'>
                    <WaitlistActions waitlist={waitlist} onView={handleView} />
                  </div>
                );
              },
            },
          ]}
          pagination={{
            currentPage: Number(meta?.page ?? 1),
            totalPages: Math.ceil(
              Number(meta?.total ?? 0) / Number(meta?.limit ?? 10),
            ),
            totalItems: Number(meta?.total ?? 0),
            itemsPerPage: Number(meta?.limit ?? 10),
            onItemsPerPageChange: handleItemsPerPageChange,
            rootUrl: '',
          }}
        />
      </div>

      <WaitlistViewDialog
        waitlist={selectedWaitlist}
        open={isDialogOpen}
        onOpenChange={(open) => {
          setIsDialogOpen(open);
          if (!open) {
            setSelectedWaitlist(null);
          }
        }}
      />
    </>
  );
};
