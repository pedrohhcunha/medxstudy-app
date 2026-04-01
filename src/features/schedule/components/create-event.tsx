import { GoogleIcon, PlusSignIcon } from 'hugeicons-react';
import { useQuery } from '@tanstack/react-query';
import {
  addDays,
  addMonths,
  addWeeks,
  addYears,
  format,
  parseISO,
} from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { useEffect, useMemo } from 'react';
import { Controller } from 'react-hook-form';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Form,
  FormDialog,
  Input,
  Select,
  Textarea,
} from '@/components/ui/form';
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
    repeat: z.boolean().default(false),
    repeatFrequency: z.enum(['day', 'week', 'month', 'year']).optional(),
    repeatCount: z.coerce.number().min(1).optional(),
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
  )
  .refine(
    (data) => {
      if (data.repeat) {
        return !!data.repeatFrequency && !!data.repeatCount;
      }
      return true;
    },
    {
      message:
        'Frequência e quantidade são obrigatórias quando repetir está ativado',
      path: ['repeatFrequency'],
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
      repeat,
      repeatFrequency,
      repeatCount,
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

    // Combinar data e hora em formato ISO 8601
    const originalStartTime = new Date(
      `${startDate}T${startTimeStr}`,
    ).toISOString();
    const originalEndTime = new Date(`${endDate}T${endTimeStr}`).toISOString();

    if (repeat && repeatFrequency && repeatCount) {
      const eventsToCreate = [];
      const startDateObj = parseISO(originalStartTime);
      const endDateObj = parseISO(originalEndTime);
      const timeDifference = endDateObj.getTime() - startDateObj.getTime();
      const count = Number(repeatCount);

      for (let i = 0; i < count; i++) {
        let newStartDate = startDateObj;

        if (repeatFrequency === 'day') {
          newStartDate = addDays(startDateObj, i);
        } else if (repeatFrequency === 'week') {
          newStartDate = addWeeks(startDateObj, i);
        } else if (repeatFrequency === 'month') {
          newStartDate = addMonths(startDateObj, i);
        } else if (repeatFrequency === 'year') {
          newStartDate = addYears(startDateObj, i);
        }

        const newEndDate = new Date(newStartDate.getTime() + timeDifference);

        eventsToCreate.push({
          title: baseValues.title,
          description: baseValues.description,
          startTime: newStartDate.toISOString(),
          endTime: newEndDate.toISOString(),
          location: baseValues.location,
          attendees,
          createMeetLink: baseValues.createMeetLink,
        });
      }

      eventsToCreate.forEach((event) => {
        createEventMutation.mutate(event);
      });
      toast.success('Eventos criados com sucesso.');
    } else {
      createEventMutation.mutate({
        title: baseValues.title,
        description: baseValues.description,
        startTime: originalStartTime,
        endTime: originalEndTime,
        location: baseValues.location,
        attendees,
        createMeetLink: baseValues.createMeetLink,
      });
      toast.success('Evento criado com sucesso.');
    }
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
              repeat: false,
              repeatFrequency: undefined,
              repeatCount: undefined,
            },
          }}
          schema={createEventSchema}
        >
          {({ register, formState, watch, setValue, control }) => {
            const startDate = watch('startDate');
            const endDate = watch('endDate');
            const repeatEnabled = watch('repeat');
            const repeatFrequency = watch('repeatFrequency');
            const repeatCount = watch('repeatCount');
            const startTime = watch('startTime');
            const endTime = watch('endTime');

            useEffect(() => {
              if (startDate) {
                setValue('endDate', startDate, {
                  shouldDirty: true,
                  shouldTouch: true,
                  shouldValidate: true,
                });
              }
            }, [startDate, setValue]);

            const recurrenceDates = useMemo(() => {
              if (
                !repeatEnabled ||
                !repeatFrequency ||
                !repeatCount ||
                !startDate ||
                !startTime ||
                !endDate ||
                !endTime
              ) {
                return [];
              }

              const dates = [];
              const startDateObj = parseISO(
                new Date(`${startDate}T${startTime}`).toISOString(),
              );
              const endDateObj = parseISO(
                new Date(`${endDate}T${endTime}`).toISOString(),
              );
              const timeDifference =
                endDateObj.getTime() - startDateObj.getTime();
              const count =
                typeof repeatCount === 'number'
                  ? repeatCount
                  : parseInt(String(repeatCount || '1'));

              for (let i = 0; i < count; i++) {
                let date = startDateObj;

                if (repeatFrequency === 'day') {
                  date = addDays(startDateObj, i);
                } else if (repeatFrequency === 'week') {
                  date = addWeeks(startDateObj, i);
                } else if (repeatFrequency === 'month') {
                  date = addMonths(startDateObj, i);
                } else if (repeatFrequency === 'year') {
                  date = addYears(startDateObj, i);
                }

                const occurrenceEndDate = new Date(
                  date.getTime() + timeDifference,
                );
                const formattedDate = format(
                  date,
                  "dd 'de' MMMM 'de' yyyy 'às' HH:mm",
                  { locale: ptBR },
                );

                dates.push({
                  formatted: formattedDate,
                  startDate: date,
                  endDate: occurrenceEndDate,
                });
              }

              return dates;
            }, [
              repeatEnabled,
              repeatFrequency,
              repeatCount,
              startDate,
              startTime,
              endDate,
              endTime,
            ]);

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
                  <div className='space-y-4'>
                    <div className='flex items-center gap-3'>
                      <Controller
                        name='repeat'
                        control={control}
                        render={({ field }) => (
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                            id='repeat'
                          />
                        )}
                      />
                      <label
                        htmlFor='repeat'
                        className='text-sm font-medium cursor-pointer'
                      >
                        Repetir evento
                      </label>
                    </div>

                    {repeatEnabled && (
                      <div className='space-y-4 p-4 bg-muted/30 rounded-lg border border-border/50'>
                        <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                          <Select
                            label='Repetir todo/a *'
                            registration={register('repeatFrequency')}
                            options={[
                              { label: 'Dia', value: 'day' },
                              { label: 'Semana', value: 'week' },
                              { label: 'Mês', value: 'month' },
                              { label: 'Ano', value: 'year' },
                            ]}
                            placeholder='Selecione a frequência'
                            error={formState.errors['repeatFrequency']}
                          />

                          <Controller
                            name='repeatCount'
                            control={control}
                            render={({ field }) => {
                              const frequencyLabels: Record<string, string> = {
                                day: 'dias',
                                week: 'semanas',
                                month: 'meses',
                                year: 'anos',
                              };

                              const isFeminine = repeatFrequency === 'week';
                              const quantifier = isFeminine
                                ? 'quantas'
                                : 'quantos';

                              const label =
                                repeatFrequency &&
                                frequencyLabels[repeatFrequency as string]
                                  ? `Por ${quantifier} ${
                                      frequencyLabels[repeatFrequency as string]
                                    }? *`
                                  : 'Por quantos períodos? *';

                              return (
                                <Input
                                  type='number'
                                  label={label}
                                  placeholder='Ex: 3'
                                  min='1'
                                  {...field}
                                  registration={register('repeatCount', {
                                    valueAsNumber: true,
                                  })}
                                  error={formState.errors['repeatCount']}
                                />
                              );
                            }}
                          />
                        </div>

                        {recurrenceDates.length > 0 && (
                          <div className='space-y-3 pt-4 border-t border-border max-h-48 overflow-y-auto'>
                            <p className='text-sm font-medium'>
                              Datas que serão agendadas:
                            </p>
                            <ul className='space-y-2'>
                              {recurrenceDates.map((dateObj, index) => (
                                <li
                                  key={index}
                                  className='text-sm p-2 bg-background rounded-md border border-border/50'
                                >
                                  {index + 1}. {dateObj.formatted}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )}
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
