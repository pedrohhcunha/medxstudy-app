import { GoogleIcon } from 'hugeicons-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { toast } from '@/components/ui/sonner';
import { getAuthUrl } from '../api/get-auth-url';
import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { useUser } from '@/lib/auth';

export const GoogleCalendarAuthDialog = NiceModal.create(() => {
  const [isLoading, setIsLoading] = useState(false);
  const { remove, visible } = useModal();
  const { data: user } = useUser();

  const handleAuthenticate = async () => {
    try {
      setIsLoading(true);
      const { url } = await getAuthUrl(user!.studentId?._id);
      // Redirecionar para a URL de autenticação do Google
      window.location.href = url;
    } catch (error) {
      console.error('Erro ao obter URL de autenticação:', error);
      toast.error('Erro', {
        description: 'Não foi possível obter a URL de autenticação',
      });
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={visible} onOpenChange={remove}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Conectar Google Calendar</DialogTitle>
          <DialogDescription>
            Para criar eventos no Google Calendar, é necessário conectar sua
            conta do Google. Você será redirecionado para autorizar o acesso.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button
            variant='secondary'
            onClick={() => remove()}
            disabled={isLoading}
          >
            Cancelar
          </Button>
          <Button
            onClick={handleAuthenticate}
            disabled={isLoading}
            leftIcon={<GoogleIcon className='size-4' />}
          >
            {isLoading ? 'Carregando...' : 'Conectar Google Calendar'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
});
