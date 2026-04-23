import { PencilEdit01Icon } from 'hugeicons-react';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Form, FormDialog, Input, Textarea } from '@/components/ui/form';
import { toast } from '@/components/ui/sonner';
import { Authorization, ROLES } from '@/lib/authorization';
import type { ScheduleEvent } from '@/types/api';

import { useUpdateEvent } from '../api/use-update-event';

const updateEventSchema = z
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
    },
  );

type UpdateEventProps = {
  eventId: string;
  event: ScheduleEvent;
};

const formatDateForInput = (dateString: string): string => {
  const date = new Date(dateString);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const formatTimeForInput = (dateString: string): string => {
  const date = new Date(dateString);
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${hours}:${minutes}`;
};

export const UpdateEvent = ({ eventId, event }: UpdateEventProps) => {
  const updateEventMutation = useUpdateEvent(eventId);

  const handleSubmit = (values: z.infer<typeof updateEventSchema>) => {
    const attendees = values.attendees
      ? values.attendees
          .split(',')
          .map((email) => email.trim())
          .filter(Boolean)
      : undefined;

    // Combinar data e hora em formato ISO 8601
    const startTime = new Date(
      `${values.startDate}T${values.startTime}`,
    ).toISOString();
    const endTime = new Date(
      `${values.endDate}T${values.endTime}`,
    ).toISOString();

    updateEventMutation.mutate(
      {
        title: values.title,
        description: values.description,
        startTime,
        endTime,
        location: values.location,
        attendees,
        createMeetLink: values.createMeetLink,
      },
      {
        onSuccess: () => {
          toast.success('Evento atualizado com sucesso');
        },
        onError: (err: any) => {
          toast.error('Falha ao atualizar evento', {
            description:
              err?.message || 'Ocorreu um erro ao tentar atualizar o evento.',
          });
        },
      },
    );
  };

  return (
    <Authorization allowedRoles={[ROLES.STUDENT]}>
      <FormDialog
        isDone={updateEventMutation.isSuccess}
        maxWidthClassName='max-w-[calc(100vw-1rem)] sm:max-w-[560px]'
        triggerButton={
          <Button
            variant='outline'
            size='sm'
            leftIcon={<PencilEdit01Icon className='size-4' />}
          >
            Editar
          </Button>
        }
        title='Editar evento'
        submitButton={
          <Button
            type='submit'
            isLoading={updateEventMutation.isPending}
            form={`update-event-${eventId}`}
          >
            Salvar
          </Button>
        }
      >
        <Form
          id={`update-event-${eventId}`}
          onSubmit={handleSubmit}
          options={{
            defaultValues: {
              title: event.title,
              description: event.description || '',
              startDate: formatDateForInput(event.startTime),
              startTime: formatTimeForInput(event.startTime),
              endDate: formatDateForInput(event.endTime),
              endTime: formatTimeForInput(event.endTime),
              location: event.location || '',
              attendees: event.attendees?.join(', ') || '',
              createMeetLink: false,
            },
          }}
          schema={updateEventSchema}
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
                  <div className='grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4'>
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
                  <div className='grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4'>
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
                      id={`createMeetLink-${eventId}`}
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
                        htmlFor={`createMeetLink-${eventId}`}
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
