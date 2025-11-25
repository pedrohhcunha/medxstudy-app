import { IconPlus } from '@tabler/icons-react';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Form, FormDialog, Input, Textarea } from '@/components/ui/form';
import { Authorization, ROLES } from '@/lib/authorization';

import { useCreateEvent } from '../api/use-create-event';

const createEventSchema = z
  .object({
    title: z.string().min(1, 'Título é obrigatório'),
    description: z.string().optional(),
    startDate: z.string().min(1, 'Data de início é obrigatória'),
    startTime: z.string().min(1, 'Hora de início é obrigatória'),
    endDate: z.string().min(1, 'Data de término é obrigatória'),
    endTime: z.string().min(1, 'Hora de término é obrigatória'),
    location: z.string().optional(),
    attendees: z.string().optional(),
    createMeetLink: z.boolean().optional(),
  })
  .refine(
    (data) => {
      if (data.startDate && data.startTime && data.endDate && data.endTime) {
        const startDateTime = new Date(`${data.startDate}T${data.startTime}`);
        const endDateTime = new Date(`${data.endDate}T${data.endTime}`);
        return startDateTime < endDateTime;
      }
      return true;
    },
    {
      message:
        'Data e hora de término devem ser posteriores à data e hora de início',
      path: ['endTime'],
    }
  );

export const CreateEvent = () => {
  const createEventMutation = useCreateEvent();

  const handleSubmit = (values: z.infer<typeof createEventSchema>) => {
    const attendees = values.attendees
      ? values.attendees
          .split(',')
          .map((email) => email.trim())
          .filter(Boolean)
      : undefined;

    // Combinar data e hora em formato ISO 8601
    const startTime = new Date(
      `${values.startDate}T${values.startTime}`
    ).toISOString();
    const endTime = new Date(
      `${values.endDate}T${values.endTime}`
    ).toISOString();

    createEventMutation.mutate({
      title: values.title,
      description: values.description,
      startTime,
      endTime,
      location: values.location,
      attendees,
      createMeetLink: values.createMeetLink,
    });
  };

  return (
    <Authorization allowedRoles={[ROLES.STUDENT]}>
      <FormDialog
        isDone={createEventMutation.isSuccess}
        triggerButton={
          <Button size='sm' icon={<IconPlus className='size-4' />}>
            Criar evento
          </Button>
        }
        title='Criar evento'
        submitButton={
          <Button
            type='submit'
            isLoading={createEventMutation.isPending}
            form='create-event'
          >
            Criar
          </Button>
        }
      >
        <Form
          id='create-event'
          onSubmit={handleSubmit}
          options={{
            defaultValues: {
              title: '',
              description: '',
              startDate: '',
              startTime: '',
              endDate: '',
              endTime: '',
              location: '',
              attendees: '',
              createMeetLink: false,
            },
          }}
          schema={createEventSchema}
        >
          {({ register, formState, watch, setValue }) => {
            return (
              <>
                <div className='space-y-4'>
                  <Input
                    label='Título *'
                    placeholder='Digite o título do evento'
                    error={formState.errors['title']}
                    registration={register('title')}
                  />
                  <Textarea
                    label='Descrição'
                    placeholder='Digite a descrição do evento'
                    error={formState.errors['description']}
                    registration={register('description')}
                    rows={4}
                  />
                  <div className='grid grid-cols-2 gap-4'>
                    <Input
                      label='Data de início *'
                      type='date'
                      error={formState.errors['startDate']}
                      registration={register('startDate')}
                    />
                    <Input
                      label='Hora de início *'
                      type='time'
                      error={formState.errors['startTime']}
                      registration={register('startTime')}
                    />
                  </div>
                  <div className='grid grid-cols-2 gap-4'>
                    <Input
                      label='Data de término *'
                      type='date'
                      error={formState.errors['endDate']}
                      registration={register('endDate')}
                    />
                    <Input
                      label='Hora de término *'
                      type='time'
                      error={formState.errors['endTime']}
                      registration={register('endTime')}
                    />
                  </div>
                  <Input
                    label='Local'
                    placeholder='Digite o local do evento'
                    error={formState.errors['location']}
                    registration={register('location')}
                  />
                  <Input
                    label='Participantes (emails separados por vírgula)'
                    placeholder='email1@example.com, email2@example.com'
                    error={formState.errors['attendees']}
                    registration={register('attendees')}
                  />
                  <div className='flex items-start space-x-2'>
                    <Checkbox
                      id='createMeetLink'
                      checked={watch('createMeetLink') || false}
                      onCheckedChange={(checked) => {
                        setValue('createMeetLink', checked === true, {
                          shouldDirty: true,
                          shouldTouch: true,
                          shouldValidate: true,
                        });
                      }}
                      className='mt-0.5'
                      aria-invalid={
                        formState.errors['createMeetLink'] ? 'true' : 'false'
                      }
                    />
                    <div className='space-y-1'>
                      <label
                        htmlFor='createMeetLink'
                        className='text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70'
                      >
                        Criar link do Google Meet automaticamente
                      </label>
                      <p className='text-xs text-muted-foreground'>
                        Um link do Google Meet será criado e adicionado ao local
                        do evento
                      </p>
                    </div>
                  </div>
                </div>
              </>
            );
          }}
        </Form>
      </FormDialog>
    </Authorization>
  );
};
