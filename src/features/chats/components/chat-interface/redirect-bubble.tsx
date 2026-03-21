import { useNavigate } from 'react-router';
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
    navigate(suggestiveRedirect.path);
  };

  return (
    <div
      className={cn(
        'flex items-center h-full gap-2 p-2 rounded-xl bg-muted/60 border border-border/50 text-sm',
        className,
      )}
      role='status'
      aria-label='Sugestão de redirecionamento'
    >
      <span className='sr-only text-xs'>
        A IA sugeriu ir para: {suggestiveRedirect.label}
      </span>
      <Button
        variant='secondary'
        size='sm'
        className='gap-1.5 h-8 text-xs font-medium'
        onClick={handleRedirect}
      >
        <span className='text-xs flex items-center gap-1'>
          Ir para {suggestiveRedirect.label}
          <ArrowRight01Icon className='h-3.5 w-3.5' />
        </span>
      </Button>
    </div>
  );
};
