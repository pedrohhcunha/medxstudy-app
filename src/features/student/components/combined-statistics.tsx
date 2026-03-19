import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  ArrowHorizontalIcon,
  Message01Icon,
  File02Icon,
} from 'hugeicons-react';
import { Skeleton } from '@/components/ui/skeleton';
import { useStudentDashboard } from '../api/get-student-dashboard';

export function CombinedStatistics() {
  const { data, isLoading, isError } = useStudentDashboard();

  const stats = data?.data?.stats;

  return (
    <Card>
      <CardHeader>
        <CardTitle className='text-lg font-semibold flex items-center gap-2'>
          <ArrowHorizontalIcon className='h-5 w-5' />
          Estatísticas
        </CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className='grid grid-cols-2 gap-6'>
            <div className='flex items-center gap-4'>
              <Skeleton className='h-16 w-16 rounded-xl' />
              <div className='flex-1 space-y-2'>
                <Skeleton className='h-4 w-24' />
                <Skeleton className='h-8 w-16' />
                <Skeleton className='h-3 w-32' />
              </div>
            </div>
            <div className='flex items-center gap-4'>
              <Skeleton className='h-16 w-16 rounded-xl' />
              <div className='flex-1 space-y-2'>
                <Skeleton className='h-4 w-24' />
                <Skeleton className='h-8 w-16' />
                <Skeleton className='h-3 w-32' />
              </div>
            </div>
          </div>
        ) : isError ? (
          <div className='text-center py-6 text-muted-foreground'>
            <p className='text-sm'>Erro ao carregar estatísticas</p>
          </div>
        ) : (
          <div className='grid grid-cols-2 gap-6'>
            <div className='flex items-center gap-4'>
              <div className='flex-shrink-0 p-4 rounded-xl bg-primary/10'>
                <Message01Icon className='h-8 w-8 text-primary' />
              </div>
              <div className='flex-1 min-w-0'>
                <p className='text-sm text-muted-foreground'>Total de Chats</p>
                <p className='text-3xl font-bold mt-1'>
                  {stats?.totalChats ?? 0}
                </p>
                <p className='text-xs text-muted-foreground mt-1'>
                  Todas as conversas
                </p>
              </div>
            </div>
            <div className='flex items-center gap-4'>
              <div className='flex-shrink-0 p-4 rounded-xl bg-success/10'>
                <File02Icon className='h-8 w-8 text-success' />
              </div>
              <div className='flex-1 min-w-0'>
                <p className='text-sm text-muted-foreground'>Resumos Criados</p>
                <p className='text-3xl font-bold mt-1'>
                  {stats?.totalNotes ?? 0}
                </p>
                <p className='text-xs text-muted-foreground mt-1'>
                  Todas os resumos
                </p>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
