import { Button } from '@/components/ui/button';
import { Form, Input, Textarea } from '@/components/ui/form';
import { toast } from '@/components/ui/sonner';
import { SentIcon } from 'hugeicons-react';
import { useRef } from 'react';
import { z } from 'zod';
import { useCreateSupportMessage } from '../api/create-support-message';

const supportFormSchema = z.object({
  subject: z.string().min(3, 'Informe o assunto do chamado'),
  description: z
    .string()
    .min(10, 'Descreva sua dúvida com pelo menos 10 caracteres'),
});

type SupportFormValues = z.infer<typeof supportFormSchema>;

export const SupportForm = () => {
  const resetRef = useRef<(() => void) | null>(null);

  const createSupportMessageMutation = useCreateSupportMessage({
    mutationConfig: {
      onSuccess: () => {
        toast.success('Chamado aberto com sucesso!', {
          description: 'Nossa equipe entrará em contato em breve.',
        });
        if (resetRef.current) {
          resetRef.current();
        }
      },
      onError: () => {
        toast.error('Erro ao enviar chamado', {
          description: 'Por favor, tente novamente mais tarde.',
        });
      },
    },
  });

  return (
    <Form<SupportFormValues>
      onSubmit={(values) => {
        createSupportMessageMutation.mutate({
          message: `Assunto: ${values.subject}\n\n${values.description}`,
        });
      }}
      options={{
        defaultValues: {
          subject: '',
          description: '',
        },
      }}
      schema={supportFormSchema}
    >
      {({ register, formState, reset }) => {
        resetRef.current = reset;

        return (
          <div className='space-y-3'>
            <Input
              label='Assunto'
              placeholder='Ex: Problema ao acessar os resumos...'
              error={formState.errors['subject']}
              registration={register('subject')}
            />
            <Textarea
              label='Descrição'
              placeholder='Descreva sua dúvida, problema ou sugestão com mais detalhes...'
              error={formState.errors['description']}
              registration={register('description')}
              rows={5}
              className='resize-none'
            />
            <div className='flex items-center justify-between pt-1'>
              <p className='text-xs text-muted-foreground'>
                Respondemos em até 24 horas úteis
              </p>
              <Button
                type='submit'
                isLoading={createSupportMessageMutation.isPending}
                leftIcon={<SentIcon className='size-4' />}
              >
                Enviar
              </Button>
            </div>
          </div>
        );
      }}
    </Form>
  );
};
