import { Skeleton } from '@/components/ui/skeleton';

export function ChatSessionsLoading() {
  return (
    <div className='space-y-4'>
      <div className='space-y-2'>
        <Skeleton className='h-6 w-20 px-2' />
        {[1, 2, 3].map((i) => (
          <div key={i} className='flex items-center gap-2 px-2 py-1.5'>
            <Skeleton className='h-7 w-7 rounded-md flex-shrink-0' />
            <Skeleton className='h-4 flex-1' />
          </div>
        ))}
      </div>
      <div className='space-y-2'>
        <Skeleton className='h-6 w-24 px-2' />
        {[1, 2].map((i) => (
          <div key={i} className='flex items-center gap-2 px-2 py-1.5'>
            <Skeleton className='h-7 w-7 rounded-md flex-shrink-0' />
            <Skeleton className='h-4 flex-1' />
          </div>
        ))}
      </div>
    </div>
  );
}
