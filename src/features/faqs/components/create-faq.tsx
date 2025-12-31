import { toast } from '@/components/ui/sonner';
import { PlusSignIcon } from 'hugeicons-react';

import { Button } from '@/components/ui/button';
import { Form, FormDialog, Input, Textarea } from '@/components/ui/form';
import { Authorization, ROLES } from '@/lib/authorization';

import { createFaqInputSchema, useCreateFaq } from '../api/create-faq';

export const CreateFaq = () => {
  const createFaqMutation = useCreateFaq({
    mutationConfig: {
      onSuccess: () => {
        toast.success('Sucesso!', {
          description: 'FAQ criada com sucesso',
        });
      },
    },
  });

  return (
    <Authorization allowedRoles={[ROLES.ADMINISTRATOR]}>
      <FormDialog
        isDone={createFaqMutation.isSuccess}
        triggerButton={
          <Button size='sm' leftIcon={<PlusSignIcon className='size-4' />}>
            Criar FAQ
          </Button>
        }
        title='Criar FAQ'
        submitButton={
          <Button
            type='submit'
            isLoading={createFaqMutation.isPending}
            form='create-faq'
          >
            Criar
          </Button>
        }
      >
        <Form
          id='create-faq'
          onSubmit={(values) => {
            createFaqMutation.mutate(values);
          }}
          options={{
            defaultValues: {
              question: '',
              answer: '',
            },
          }}
          schema={createFaqInputSchema}
        >
          {({ register, formState }) => {
            return (
              <>
                <div className='space-y-4'>
                  <Input
                    label='Pergunta *'
                    placeholder='Digite a pergunta'
                    error={formState.errors['question']}
                    registration={register('question')}
                  />
                  <Textarea
                    label='Resposta *'
                    placeholder='Digite a resposta'
                    error={formState.errors['answer']}
                    registration={register('answer')}
                    rows={6}
                  />
                </div>
              </>
            );
          }}
        </Form>
      </FormDialog>
    </Authorization>
  );
};
