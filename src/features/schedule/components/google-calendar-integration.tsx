import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Spinner } from '@/components/ui/spinner';
import { Switch } from '@/components/ui/form/switch';
import { toast } from 'sonner';
import { GoogleIcon } from 'hugeicons-react';
import { useState } from 'react';
import { getAuthUrl } from '../api/get-auth-url';
import { useConnectionStatus } from '../api/use-connection-status';
import { useDisconnectGoogleCalendar } from '../api/disconnect-google-calendar';

import { env } from '@/config/env';

type GoogleCalendarIntegrationProps = {
  studentId?: string;
};

export const GoogleCalendarIntegration = ({
  studentId,
}: GoogleCalendarIntegrationProps) => {
  const [isDisconnectDialogOpen, setIsDisconnectDialogOpen] = useState(false);

  const { data: connectionStatus, isLoading } = useConnectionStatus({
    studentId,
  });

  if (!env.ENABLE_GOOGLE_CALENDAR) return null;

  const disconnectMutation = useDisconnectGoogleCalendar({
    mutationConfig: {
      onSuccess: () => {
        toast.success('Google Calendar desconectado com sucesso');
        setIsDisconnectDialogOpen(false);
      },
      onError: (error) => {
        toast.error(
          error instanceof Error
            ? error.message
            : 'Erro ao desconectar Google Calendar',
        );
      },
    },
  });

  const handleConnect = async () => {
    try {
      const { url } = await getAuthUrl(studentId);
      window.location.href = url;
    } catch (error) {
      console.error('Erro ao obter URL de autenticação:', error);
      toast.error('Erro ao conectar com Google Calendar');
    }
  };

  const handleDisconnect = () => {
    disconnectMutation.mutate(studentId);
  };

  const handleToggle = async (checked: boolean) => {
    if (checked) {
      await handleConnect();
    } else {
      setIsDisconnectDialogOpen(true);
    }
  };

  if (isLoading) {
    return (
      <div className='flex justify-center items-center py-12'>
        <Spinner size='lg' />
      </div>
    );
  }

  const isConnected = connectionStatus?.connected;

  return (
    <>
      <div className='space-y-6'>
        <div className='border rounded-lg p-6 bg-card hover:shadow-md transition-shadow'>
          <div className='flex items-center justify-between gap-6'>
            <div className='flex items-center gap-4 flex-1'>
              <div className='w-12 h-12 rounded-lg bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center shrink-0'>
                <GoogleIcon className='w-6 h-6 text-blue-600 dark:text-blue-400' />
              </div>
              <div className='flex-1 min-w-0'>
                <h3 className='text-base font-semibold mb-1'>
                  Google Calendar
                </h3>
                <p className='text-sm text-muted-foreground leading-relaxed'>
                  Sincronize automaticamente seus agendamentos e eventos com o
                  Google Calendar.
                </p>
              </div>
            </div>

            <div className='flex items-center shrink-0'>
              <Switch
                checked={isConnected}
                onCheckedChange={handleToggle}
                disabled={disconnectMutation.isPending}
              />
            </div>
          </div>
        </div>
      </div>

      <Dialog
        open={isDisconnectDialogOpen}
        onOpenChange={setIsDisconnectDialogOpen}
      >
        <DialogContent>
          <DialogHeader>
            <div className='flex items-center gap-3 mb-2'>
              <div className='w-11 h-11 rounded-xl bg-orange-50 dark:bg-orange-900/20 flex items-center justify-center shrink-0'>
                <GoogleIcon className='w-5 h-5 text-orange-600 dark:text-orange-400' />
              </div>
              <DialogTitle className='text-lg'>
                Desconectar Google Calendar
              </DialogTitle>
            </div>
            <DialogDescription className='text-sm'>
              Tem certeza que deseja desconectar sua conta do Google Calendar?
              Novos eventos não serão mais sincronizados automaticamente.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant='secondary'
              onClick={() => setIsDisconnectDialogOpen(false)}
              disabled={disconnectMutation.isPending}
            >
              Cancelar
            </Button>
            <Button
              variant='destructive'
              onClick={handleDisconnect}
              disabled={disconnectMutation.isPending}
            >
              {disconnectMutation.isPending
                ? 'Desconectando...'
                : 'Desconectar'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};
