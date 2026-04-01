import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardAction,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { useModal } from '@ebay/nice-modal-react';
import { GoogleCalendarAuthDialog } from '@/features/schedule/components/google-calendar-auth-dialog';

type Props = {
  onConnected: () => void;
  className?: string;
};

export const GoogleCalendarConnectorCard = ({
  onConnected,
  className,
}: Props) => {
  const [connected, setConnected] = useState(false);
  const [calendarEmail, setCalendarEmail] = useState<string | null>(null);
  const { show } = useModal(GoogleCalendarAuthDialog);

  const openDialog = async () => {
    show().then(() => {
      onConnected();
    });
  };

  const handleDisconnect = () => {
    setConnected(false);
    setCalendarEmail(null);
  };

  return (
    <Card className={className}>
      <CardHeader>
        <div>
          <CardTitle>Google Calendar</CardTitle>
          <CardDescription>
            Sincronize sua agenda do Google para sincronizar disponibilidade e
            eventos.
          </CardDescription>
        </div>
        <CardAction />
      </CardHeader>
      <CardContent>
        <div className='flex items-center gap-3'>
          {!connected ? (
            <>
              <Button onClick={openDialog}>Conectar Google Agenda</Button>
              <p className='text-sm text-muted-foreground'>
                Conecte sua agenda para sincronizar disponibilidade.
              </p>
            </>
          ) : (
            <div className='flex items-center gap-3'>
              <div>
                <div className='text-sm'>
                  Conectado: <strong>{calendarEmail}</strong>
                </div>
                <div className='text-xs text-muted-foreground'>
                  Eventos serão sincronizados.
                </div>
              </div>
              <Button variant='secondary' onClick={handleDisconnect}>
                Desconectar
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
