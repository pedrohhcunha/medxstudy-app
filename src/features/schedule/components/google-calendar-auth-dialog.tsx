import { IconBrandGoogle } from '@tabler/icons-react';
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

type GoogleCalendarAuthDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  studentId?: string;
};

export const GoogleCalendarAuthDialog = ({
  open,
  onOpenChange,
  studentId,
}: GoogleCalendarAuthDialogProps) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleAuthenticate = async () => {
    try {
      setIsLoading(true);
      const { url } = await getAuthUrl(studentId);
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
    <Dialog open={open} onOpenChange={onOpenChange}>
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
            variant='outline'
            onClick={() => onOpenChange(false)}
            disabled={isLoading}
          >
            Cancelar
          </Button>
          <Button
            onClick={handleAuthenticate}
            disabled={isLoading}
            icon={<IconBrandGoogle className='size-4' />}
          >
            {isLoading ? 'Carregando...' : 'Conectar Google Calendar'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
