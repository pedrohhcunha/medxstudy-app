import { PencilEdit01Icon } from 'hugeicons-react';
import { toast } from '@/components/ui/sonner';

import { Button } from '@/components/ui/button';
import { Form, FormDialog, Input, Textarea } from '@/components/ui/form';
import { ActionItem } from '@/components/ui/table/action-item';
import type { Faq } from '../api/get-faqs';

import { updateFaqInputSchema, useUpdateFaq } from '../api/update-faq';

interface UpdateFaqProps {
  faqId: string;
  faq: Faq;
}

export const UpdateFaq = ({ faqId, faq }: UpdateFaqProps) => {
  const updateFaqMutation = useUpdateFaq({
    mutationConfig: {
      onSuccess: () => {
        toast.success('Sucesso!', {
          description: 'FAQ atualizada com sucesso',
        });
      },
    },
  });

  return (
    <FormDialog
      isDone={updateFaqMutation.isSuccess}
      triggerButton={
        <ActionItem>
          <PencilEdit01Icon className='h-4 w-4' />
          Editar
        </ActionItem>
      }
      title='Editar FAQ'
      submitButton={
        <Button
          type='submit'
          isLoading={updateFaqMutation.isPending}
          form={`update-faq-${faqId}`}
        >
          Salvar
        </Button>
      }
    >
      <Form
        id={`update-faq-${faqId}`}
        onSubmit={(values) => {
          updateFaqMutation.mutate({ data: values, faqId });
        }}
        options={{
          defaultValues: {
            question: faq.question,
            answer: faq.answer,
          },
        }}
        schema={updateFaqInputSchema}
      >
        {({ register, formState }) => {
          return (
            <>
              <div className='space-y-4'>
                <Input
                  label='Pergunta *'
                  error={formState.errors['question']}
                  registration={register('question')}
                />
                <Textarea
                  label='Resposta *'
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
  );
};
