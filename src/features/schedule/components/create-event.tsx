import { GoogleIcon, PlusSignIcon } from 'hugeicons-react';
import { useQuery } from '@tanstack/react-query';
import { z } from 'zod';
import { useEffect } from 'react';

import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Form, FormDialog, Input, Textarea } from '@/components/ui/form';
import { Authorization, ROLES } from '@/lib/authorization';

import { getConnectionStatus } from '../api/get-connection-status';
import { useCreateEvent } from '../api/use-create-event';
import { GoogleCalendarAuthDialog } from './google-calendar-auth-dialog';
import { useModal } from '@ebay/nice-modal-react';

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
      if (data.startDate && data.startTime) {
        const startDateTime = new Date(`${data.startDate}T${data.startTime}`);
        const now = new Date();
        now.setSeconds(0, 0);
        return startDateTime >= now;
      }
      return true;
    },
    {
      message:
        'A data e hora de início não podem ser anteriores à data e hora atual',
      path: ['startDate'],
    },
  )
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

import { env } from '@/config/env';
import { toast } from '@/components/ui/sonner';

type CreateEventProps = {
  compactTrigger?: boolean;
};

export const CreateEvent = ({ compactTrigger = false }: CreateEventProps) => {
  const { show } = useModal(GoogleCalendarAuthDialog);

  const { data: connectionStatus } = useQuery({
    queryKey: ['schedule', 'connection-status'],
    queryFn: () => getConnectionStatus(),
  });

  const createEventMutation = useCreateEvent();

  const handleSubmit = (values: z.infer<typeof createEventSchema>) => {
    const {
      startDate,
      startTime: startTimeStr,
      endDate,
      endTime: endTimeStr,
      ...baseValues
    } = values;

    const attendees = baseValues.attendees
      ? baseValues.attendees
          .split(',')
          .map((email) => email.trim())
          .filter(Boolean)
      : undefined;

    createEventMutation.mutate({
      title: baseValues.title,
      description: baseValues.description,
      startTime: new Date(`${startDate}T${startTimeStr}`).toISOString(),
      endTime: new Date(`${endDate}T${endTimeStr}`).toISOString(),
      location: baseValues.location,
      attendees,
      createMeetLink: baseValues.createMeetLink,
    });
    toast.success('Evento criado com sucesso.');
  };

  const isConnected = connectionStatus?.connected ?? false;

  return (
    <Authorization allowedRoles={[ROLES.STUDENT]}>
      {!isConnected && env.ENABLE_GOOGLE_CALENDAR && (
        <Button
          size={compactTrigger ? 'icon' : 'sm'}
          leftIcon={<GoogleIcon className='size-4' />}
          variant='secondary'
          onClick={() => show()}
          className='mr-2'
          title='Conectar Google Calendar'
          aria-label='Conectar Google Calendar'
        >
          {!compactTrigger && 'Conectar Google Calendar'}
        </Button>
      )}
      <FormDialog
        isDone={createEventMutation.isSuccess}
        maxWidthClassName='max-w-[calc(100vw-1rem)] sm:max-w-[560px]'
        triggerButton={
          compactTrigger ? (
            <Button
              size='icon'
              title='Criar evento'
              aria-label='Criar evento'
              className='shrink-0'
            >
              <PlusSignIcon className='size-4' />
            </Button>
          ) : (
            <Button size='sm' leftIcon={<PlusSignIcon className='size-4' />}>
              Criar evento
            </Button>
          )
        }
        title='Criar evento'
        submitButton={
          <Button
            type='submit'
            isLoading={createEventMutation.isPending}
            form='create-event'
            className='w-full'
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
            const startDate = watch('startDate');

            useEffect(() => {
              if (startDate) {
                setValue('endDate', startDate, {
                  shouldDirty: true,
                  shouldTouch: true,
                  shouldValidate: true,
                });
              }
            }, [startDate, setValue]);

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
