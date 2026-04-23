import { useNavigate } from 'react-router';
import { useQueryClient } from '@tanstack/react-query';
import { useChatStore } from '../../stores/chat-store';
import { Button } from '@/components/ui/button';
import { ArrowRight01Icon } from 'hugeicons-react';
import { cn } from '@/lib/utils';
import { useDNXChatStore } from '../../stores/dnx-chat-store';

type RedirectBubbleProps = {
  className?: string;
  suggestiveRedirect?: { path: string; label: string };
  setSuggestiveRedirect?: (
    redirect: { path: string; label: string } | undefined,
  ) => void;
};

export const RedirectBubble = ({
  className,
  suggestiveRedirect: externalRedirect,
  setSuggestiveRedirect: externalSetRedirect,
}: RedirectBubbleProps) => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const mainStore = useChatStore();
  const dnxStore = useDNXChatStore();

  const internalStore = mainStore.suggestiveRedirect
    ? mainStore
    : dnxStore.suggestiveRedirect
      ? dnxStore
      : mainStore;

  const suggestiveRedirect =
    externalRedirect ?? internalStore.suggestiveRedirect;
  const setSuggestiveRedirect =
    externalSetRedirect ?? internalStore.setSuggestiveRedirect;

  if (!suggestiveRedirect) return null;

  const handleRedirect = () => {
    setSuggestiveRedirect(undefined);
    queryClient.invalidateQueries({ queryKey: ['student-notes'] });
    navigate(suggestiveRedirect.path);
  };

  return (
    <div
      className={cn('flex justify-start', className)}
      aria-label='Sugestão de redirecionamento'
    >
      <div
        className={cn(
          'inline-flex w-fit max-w-full shrink-0 items-center gap-2 rounded-xl border border-border/50 bg-muted/60 p-2 text-sm',
        )}
      >
        <span className='sr-only text-xs'>
          A IA sugeriu ir para: {suggestiveRedirect.label}
        </span>
        <Button
          variant='secondary'
          size='sm'
          className='h-8 gap-1.5 text-xs font-medium'
          onClick={handleRedirect}
        >
          <span className='flex items-center gap-1 text-xs'>
            Ir para {suggestiveRedirect.label}
            <ArrowRight01Icon className='h-3.5 w-3.5' />
          </span>
        </Button>
      </div>
    </div>
  );
};
