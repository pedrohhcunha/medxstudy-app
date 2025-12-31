import { Button } from '@/components/ui/button';
import { Form, Textarea } from '@/components/ui/form';
import { toast } from '@/components/ui/sonner';
import { SentIcon } from 'hugeicons-react';
import { useRef } from 'react';
import {
  createSupportMessageInputSchema,
  useCreateSupportMessage,
} from '../api/create-support-message';

export const SupportForm = () => {
  const resetRef = useRef<(() => void) | null>(null);

  const createSupportMessageMutation = useCreateSupportMessage({
    mutationConfig: {
      onSuccess: () => {
        toast.success('Mensagem enviada com sucesso!', {
          description: 'Nossa equipe entrará em contato em breve.',
        });
        if (resetRef.current) {
          resetRef.current();
        }
      },
      onError: () => {
        toast.error('Erro ao enviar mensagem', {
          description: 'Por favor, tente novamente mais tarde.',
        });
      },
    },
  });

  return (
    <Form
      onSubmit={(values) => {
        createSupportMessageMutation.mutate(values);
      }}
      options={{
        defaultValues: {
          message: '',
        },
      }}
      schema={createSupportMessageInputSchema}
    >
      {({ register, formState, reset }) => {
        resetRef.current = reset;

        return (
          <div className='space-y-4'>
            <Textarea
              label='Sua mensagem'
              placeholder='Descreva sua dúvida, problema ou sugestão de forma detalhada...'
              error={formState.errors['message']}
              registration={register('message')}
              rows={6}
              className='resize-none'
            />
            <div className='flex items-center justify-between pt-2'>
              <p className='text-xs text-muted-foreground'>
                Respondemos em até 24 horas úteis
              </p>
              <Button
                type='submit'
                isLoading={createSupportMessageMutation.isPending}
                leftIcon={<SentIcon className='size-4' />}
              >
                Enviar Mensagem
              </Button>
            </div>
          </div>
        );
      }}
    </Form>
  );
};
