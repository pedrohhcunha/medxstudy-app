import { useGetMemories } from '../api/use-get-memories';
import { EmptyState } from '@/components/ui/empty-state';
import { Spinner } from '@/components/ui/spinner';
import { formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Brain02Icon } from 'hugeicons-react';
import { useState } from 'react';
import type { Memory } from '@/types/api';

interface MemoryCardProps {
  memory: Memory;
}

const MemoryCard = ({ memory }: MemoryCardProps) => {
  const created = formatDistanceToNow(new Date(memory.createdAt), {
    addSuffix: true,
    locale: ptBR,
  });
  const topicLabel = getTopicLabel(memory.topic);
  return (
    <div className='group relative rounded-lg border bg-card p-4 shadow-sm'>
      <div className='flex items-start justify-between gap-4'>
        <div className='flex-1 max-w-full flex flex-row items-center justify-between'>
          <p className='text-sm text-foreground leading-relaxed overflow-hidden text-ellipsis whitespace-nowrap'>
            {`${topicLabel}: ${memory.resume}`}
          </p>
          <p className='text-xs text-muted-foreground'>{created}</p>
        </div>
      </div>
    </div>
  );
};

export const MemoriesList = () => {
  const [page, setPage] = useState(1);
  const limit = 10;

  const { data, isLoading, isError } = useGetMemories({
    page,
    limit,
  });

  if (isLoading) {
    return (
      <div className='flex justify-center items-center h-64'>
        <Spinner size='lg' />
      </div>
    );
  }

  if (isError || !data) {
    return (
      <EmptyState
        icon={<Brain02Icon className='size-12' />}
        title='Erro ao carregar memórias'
        description='Não foi possível carregar suas memórias. Tente novamente mais tarde.'
      />
    );
  }

  const memories = data.data || [];
  const meta = data.metadata;

  if (memories.length === 0) {
    return (
      <EmptyState
        icon={<Brain02Icon className='size-12' />}
        title='Nenhuma memória encontrada'
        description='Suas memórias salvas pelo genome aparecerão aqui quando disponíveis.'
      />
    );
  }

  const totalPages = Math.ceil(
    Number(meta?.total ?? 0) / Number(meta?.limit ?? 10),
  );

  return (
    <div className='space-y-4'>
      <div className='flex items-center justify-between'>
        <div>
          <h3 className='text-sm font-medium text-foreground'>
            {meta?.total ?? 0} memória
            {Number(meta?.total ?? 0) !== 1 ? 's' : ''} encontrada
            {Number(meta?.total ?? 0) !== 1 ? 's' : ''}
          </h3>
          <p className='text-xs text-muted-foreground mt-1'>
            Página {page} de {totalPages}
          </p>
        </div>
      </div>

      <div className='space-y-3'>
        {memories.map((memory) => (
          <MemoryCard key={memory._id} memory={memory} />
        ))}
      </div>

      {totalPages > 1 && (
        <div className='flex items-center justify-center gap-2 pt-4'>
          <button
            type='button'
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className='px-4 py-2 text-sm font-medium rounded-md border border-border bg-background hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors'
          >
            Anterior
          </button>
          <span className='px-4 py-2 text-sm text-muted-foreground'>
            {page} de {totalPages}
          </span>
          <button
            type='button'
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className='px-4 py-2 text-sm font-medium rounded-md border border-border bg-background hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors'
          >
            Próxima
          </button>
        </div>
      )}
    </div>
  );
};

function getTopicLabel(topic: string): string {
  const labels: Record<string, string> = {
    study_difficulties: 'Dificuldades de Estudo',
    study_preferences: 'Preferências de Estudo',
    study_methods: 'Métodos de Estudo',
    study_routine: 'Rotina de Estudo',
    strong_areas: 'Áreas Fortes',
    weak_areas: 'Áreas Fracas',
  };

  return labels[topic] || topic;
}
