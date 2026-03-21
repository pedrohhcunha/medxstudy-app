import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { AlertCircleIcon, RefreshIcon } from 'hugeicons-react';

type RewriteMessageProps = {
  sessionId?: string;
  regenerateMessage: (regenerateSessionId: string) => void;
};

export const RewriteMessage = ({
  sessionId,
  regenerateMessage,
}: RewriteMessageProps) => {
  return (
    <Alert
      variant='destructive'
      className='flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'
    >
      <div className='flex items-start gap-3'>
        <AlertCircleIcon className='size-4 translate-y-0.5' />
        <div className='flex-1'>
          <AlertTitle>Erro ao processar mensagem</AlertTitle>
          <AlertDescription>
            Não foi possível gerar a resposta. Tente novamente.
          </AlertDescription>
        </div>
      </div>
      <Button
        variant='outline'
        size='sm'
        onClick={() => {
          if (sessionId) {
            regenerateMessage(sessionId);
          }
        }}
        disabled={!sessionId}
        className='shrink-0 border-destructive/50 text-destructive hover:bg-destructive/10 hover:text-destructive'
      >
        <div className='flex items-center gap-2'>
          <RefreshIcon className='w-4 h-4' />
          Reescrever mensagem
        </div>
      </Button>
    </Alert>
  );
};
