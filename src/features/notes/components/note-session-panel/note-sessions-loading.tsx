import { Skeleton } from '@/components/ui/skeleton';

export function NoteSessionsLoading() {
  return (
    <div className='space-y-2'>
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className='flex items-center gap-2 px-2 py-1.5'>
          <Skeleton className='w-7 h-7 rounded-md' />
          <Skeleton className='flex-1 h-4' />
        </div>
      ))}
    </div>
  );
}
