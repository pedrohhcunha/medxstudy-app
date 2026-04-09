import { Delete01Icon } from 'hugeicons-react';
import { toast } from '@/components/ui/sonner';

import { Button } from '@/components/ui/button';
import { ConfirmationDialog } from '@/components/ui/dialog/index';
import { useDeleteChatSession } from '../api/use-delete-chat-session';
import { useNavigate, useParams } from 'react-router';
import { paths } from '@/config/paths';
import { useUser } from '@/lib/auth';
import { ChatMode } from '@/types/api';
import { isChatMode } from '../chat-mode-config';

type DeleteChatSessionProps = {
  id: string;
  mode?: ChatMode;
  onDelete?: () => void;
};

export const DeleteChatSession = ({
  id,
  mode,
  onDelete,
}: DeleteChatSessionProps) => {
  const { isPending, mutateAsync } = useDeleteChatSession(id);
  const navigate = useNavigate();
  const { mode: routeMode } = useParams();
  const { data: user } = useUser();

  const handleDelete = async () => {
    try {
      await mutateAsync();
      toast.success('Chat deletado com sucesso');

      if (onDelete) {
        onDelete();
      } else if (user?.studentId?._id) {
        const targetMode =
          mode ?? (isChatMode(routeMode) ? routeMode : ChatMode.DEFAULT);

        navigate(paths.student.chat.getHref(user.studentId._id, targetMode));
      }
    } catch (err: any) {
      console.error('Falha ao deletar chat', err?.message);
      toast.error('Falha ao deletar chat');
    }
  };

  return (
    <ConfirmationDialog
      icon='danger'
      title='Remover chat'
      body='Tem certeza que deseja remover esta conversa? Todas as mensagens serão perdidas.'
      triggerButton={
        <Button
          type='button'
          variant='ghost'
          size='icon'
          className='h-7 w-7'
          onClick={(e) => e.stopPropagation()}
        >
          <Delete01Icon className='h-4 w-4' />
          <span className='sr-only'>Remover chat</span>
        </Button>
      }
      confirmButton={
        <Button
          isLoading={isPending}
          type='button'
          variant='destructive'
          onClick={handleDelete}
        >
          Remover chat
        </Button>
      }
    />
  );
};
