import { PencilEdit01Icon } from 'hugeicons-react';
import { toast } from '@/components/ui/sonner';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Form, FormDialog, Textarea } from '@/components/ui/form';
import { DropdownMenuItem } from '@/components/ui/dropdown-menu';

import {
  updateStudentSystemPromptInputSchema,
  useUpdateStudentSystemPrompt,
} from '../api/update-student-system-prompt';

interface UpdateStudentSystemPromptProps {
  studentId: string;
  currentPrompt?: string;
}

export const UpdateStudentSystemPrompt = ({
  studentId,
  currentPrompt,
}: UpdateStudentSystemPromptProps) => {
  const [isDone, setIsDone] = useState(false);

  const { mutate, isPending } = useUpdateStudentSystemPrompt({
    mutationConfig: {
      onSuccess: () => {
        toast.success('Sucesso', {
          description: 'Prompt do sistema atualizado com sucesso',
        });
        setIsDone(true);
      },
    },
  });

  return (
    <FormDialog
      isDone={isDone}
      triggerButton={
        <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
          <PencilEdit01Icon className='size-4 mr-2' />
          Editar instruções do sistema
        </DropdownMenuItem>
      }
      title='Editar instruções do sistema'
      submitButton={
        <Button
          type='submit'
          isLoading={isPending}
          form={`update-system-prompt-${studentId}`}
        >
          Salvar
        </Button>
      }
    >
      <Form
        id={`update-system-prompt-${studentId}`}
        onSubmit={(values) => mutate({ studentId, data: values })}
        options={{
          defaultValues: {
            systemPrompt: currentPrompt ?? '',
          },
        }}
        schema={updateStudentSystemPromptInputSchema}
      >
        {({ register, formState }) => {
          return (
            <div className='space-y-4'>
              <Textarea
                label='System Prompt'
                error={formState.errors['systemPrompt']}
                registration={register('systemPrompt')}
                rows={10}
              />
            </div>
          );
        }}
      </Form>
    </FormDialog>
  );
};
