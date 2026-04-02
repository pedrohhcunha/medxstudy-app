import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { useQueryClient } from '@tanstack/react-query';
import {
  ArrowLeft01Icon,
  ArrowRight01Icon,
  CheckmarkCircle02Icon,
  SparklesIcon,
} from 'hugeicons-react';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Form } from '@/components/ui/form';
import { toast } from '@/components/ui/sonner';
import { paths } from '@/config/paths';
import { env } from '@/config/env';
import { getAuthUrl } from '@/features/schedule/api/get-auth-url';
import { useUser } from '@/lib/auth';
import { uploadApi } from '@/lib/upload';
import { useSubmitOnboarding } from '../api/use-submit-onboarding';
import {
  clearOnboardingDraft,
  loadOnboardingDraft,
  saveOnboardingDraft,
} from '../utils/onboarding-draft.storage';
import {
  DifficultiesStep,
  FeaturesStep,
  IntegrationsStep,
  MatrixStep,
  ObjectiveStep,
  PersonalInfoStep,
  WelcomeStep,
  type OnboardingFormValues,
} from './onboarding-flow-step-content';

type OnboardingFlowModalProps = {
  open: boolean;
  onCompleted: () => void;
};

const TOTAL_STEPS = 7;

const onboardingFormSchema = z.object({
  preferredName: z.string().min(1, 'Como prefere ser chamado é obrigatório'),
  birthDate: z
    .string()
    .regex(/^\d{2}\/\d{2}\/\d{4}$/, 'Use o formato dd/mm/aaaa'),
  objective: z.string().min(1, 'Objetivo é obrigatório'),
  difficulties: z.string().min(1, 'Dificuldades é obrigatório'),
  studyMatrixFile: z
    .instanceof(File, { message: 'Selecione um arquivo PDF' })
    .optional(),
  studyMatrixFileUrl: z.string().url().optional(),
  studyMatrixFileName: z.string().optional(),
  studyMatrixFileType: z.string().optional(),
  studyMatrixFileSize: z.number().optional(),
  googleCalendarRefreshToken: z.string().optional(),
});

const stepFieldMap: Record<number, Array<keyof OnboardingFormValues>> = {
  1: [],
  2: [],
  3: ['preferredName', 'birthDate'],
  4: ['objective'],
  5: ['difficulties'],
  6: [],
  7: [],
};

const toIsoDate = (maskedDate: string): string | null => {
  const [day, month, year] = maskedDate.split('/');
  if (!day || !month || !year || year.length !== 4) return null;
  const iso = `${year}-${month}-${day}`;
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return null;
  return iso;
};

const getStudentIdFromUser = (user?: any): string | undefined => {
  const field = user?.studentId as unknown;
  if (!field) return undefined;
  if (typeof field === 'string') return field;
  if (typeof field === 'object' && field !== null && '_id' in (field as any)) {
    const value = (field as any)._id;
    if (typeof value === 'string') return value;
  }
  return undefined;
};

export const OnboardingFlowModal = ({
  open,
  onCompleted,
}: OnboardingFlowModalProps) => {
  const { data: user } = useUser();
  const studentId = useMemo(() => getStudentIdFromUser(user), [user]);

  const location = useLocation();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const submitMutation = useSubmitOnboarding();

  const [step, setStep] = useState(1);
  const [draftRestored, setDraftRestored] = useState(false);
  const [isUploadingMatrix, setIsUploadingMatrix] = useState(false);
  const progress = useMemo(() => (step / TOTAL_STEPS) * 100, [step]);

  const goNext = () => setStep((prev) => Math.min(prev + 1, TOTAL_STEPS));
  const goBack = () => setStep((prev) => Math.max(prev - 1, 1));

  const clearGoogleCalendarParam = () => {
    const params = new URLSearchParams(location.search);
    params.delete('googleCalendar');
    navigate(
      {
        pathname: location.pathname,
        search: params.toString() ? `?${params.toString()}` : '',
      },
      { replace: true },
    );
  };

  return (
    <Dialog open={open} onOpenChange={() => undefined}>
      <DialogContent
        className='w-[95vw] max-w-[660px] overflow-hidden rounded-3xl border border-border/70 bg-background p-0 text-foreground shadow-2xl dark:bg-[#020912] dark:text-white'
        showCloseButton={false}
        overlayClassName='backdrop-blur-md bg-black/65'
        onEscapeKeyDown={(e) => e.preventDefault()}
        onInteractOutside={(e) => e.preventDefault()}
      >
        <Form
          schema={onboardingFormSchema}
          options={{
            mode: 'onTouched',
            defaultValues: {
              preferredName: '',
              birthDate: '',
              objective: '',
              difficulties: '',
              studyMatrixFile: undefined,
              studyMatrixFileUrl: undefined,
              studyMatrixFileName: undefined,
              studyMatrixFileType: undefined,
              studyMatrixFileSize: undefined,
              googleCalendarRefreshToken: undefined,
            } as OnboardingFormValues,
          }}
          onSubmit={async () => undefined}
        >
          {({
            trigger,
            handleSubmit,
            register,
            formState,
            setValue,
            watch,
            getValues,
            reset,
          }) => {
            const watchedValues = watch();
            const isGoogleConnected = Boolean(
              (user?.studentId as any)?.googleCalendarRefreshToken,
            );

            useEffect(() => {
              if (!studentId || draftRestored) return;
              const draft = loadOnboardingDraft(studentId);
              if (!draft) {
                setDraftRestored(true);
                return;
              }

              reset({
                preferredName: draft.data.preferredName || '',
                birthDate: draft.data.birthDate || '',
                objective: draft.data.objective || '',
                difficulties: draft.data.difficulties || '',
                studyMatrixFile: undefined,
                studyMatrixFileUrl: draft.data.studyMatrixFileUrl,
                studyMatrixFileName: draft.data.studyMatrixFileName,
                studyMatrixFileType: draft.data.studyMatrixFileType,
                studyMatrixFileSize: draft.data.studyMatrixFileSize,
                googleCalendarRefreshToken:
                  draft.data.googleCalendarRefreshToken,
              } as OnboardingFormValues);
              setStep(Math.min(Math.max(draft.step || 1, 1), TOTAL_STEPS));
              setDraftRestored(true);
            }, [draftRestored, reset, studentId]);

            useEffect(() => {
              if (!studentId || !draftRestored) return;

              const previous = loadOnboardingDraft(studentId);
              saveOnboardingDraft(studentId, {
                step,
                data: {
                  preferredName: watchedValues.preferredName,
                  birthDate: watchedValues.birthDate,
                  objective: watchedValues.objective,
                  difficulties: watchedValues.difficulties,
                  studyMatrixFileUrl: watchedValues.studyMatrixFileUrl,
                  studyMatrixFileName: watchedValues.studyMatrixFileName,
                  studyMatrixFileType: watchedValues.studyMatrixFileType,
                  studyMatrixFileSize: watchedValues.studyMatrixFileSize,
                  googleCalendarRefreshToken:
                    watchedValues.googleCalendarRefreshToken,
                },
                pendingGoogleConnect: previous?.pendingGoogleConnect,
                updatedAt: Date.now(),
              });
            }, [
              draftRestored,
              step,
              studentId,
              watchedValues.birthDate,
              watchedValues.difficulties,
              watchedValues.googleCalendarRefreshToken,
              watchedValues.objective,
              watchedValues.preferredName,
              watchedValues.studyMatrixFileName,
              watchedValues.studyMatrixFileSize,
              watchedValues.studyMatrixFileType,
              watchedValues.studyMatrixFileUrl,
            ]);

            useEffect(() => {
              if (!env.ENABLE_GOOGLE_CALENDAR) return;
              if (!studentId || !draftRestored) return;
              const params = new URLSearchParams(location.search);
              if (params.get('googleCalendar') !== 'connected') return;

              const draft = loadOnboardingDraft(studentId);
              if (!draft?.pendingGoogleConnect) return;

              queryClient.invalidateQueries({
                queryKey: ['authenticated-user'],
              });

              saveOnboardingDraft(studentId, {
                ...draft,
                pendingGoogleConnect: false,
                step: 7,
                updatedAt: Date.now(),
              });
              setStep(7);
              toast.success('Google Calendar conectado com sucesso!');
            }, [draftRestored, location.search, queryClient, studentId]);

            useEffect(() => {
              if (!env.ENABLE_GOOGLE_CALENDAR) return;
              if (
                !studentId ||
                !draftRestored ||
                !isGoogleConnected ||
                step !== 7
              ) {
                return;
              }

              const draft = loadOnboardingDraft(studentId);
              if (!draft?.pendingGoogleConnect) {
                return;
              }

              saveOnboardingDraft(studentId, {
                ...draft,
                pendingGoogleConnect: false,
                step: 7,
                updatedAt: Date.now(),
              });
            }, [draftRestored, isGoogleConnected, step, studentId]);

            const finishOnboarding = async () => {
              const values = getValues();
              const isoBirthDate = toIsoDate(values.birthDate);
              if (!isoBirthDate) {
                toast.error('Data de nascimento inválida.');
                return;
              }

              try {
                await submitMutation.mutateAsync({
                  preferredName: values.preferredName,
                  birthDate: isoBirthDate,
                  objective: values.objective,
                  difficulties: values.difficulties,
                  googleCalendarRefreshToken: values.googleCalendarRefreshToken,
                  studyMatrixFile: values.studyMatrixFile,
                  studyMatrixFileUrl: values.studyMatrixFileUrl,
                  studyMatrixFileName: values.studyMatrixFileName,
                  studyMatrixFileType: values.studyMatrixFileType,
                  studyMatrixFileSize: values.studyMatrixFileSize,
                });

                await queryClient.invalidateQueries({
                  queryKey: ['authenticated-user'],
                });
                if (studentId) {
                  clearOnboardingDraft(studentId);
                }
                clearGoogleCalendarParam();
                onCompleted();
                toast.success('Onboarding concluído com sucesso!');
              } catch (error: any) {
                toast.error('Erro ao concluir onboarding', {
                  description:
                    error?.response?.data?.message ||
                    error?.message ||
                    'Tente novamente em instantes.',
                });
              }
            };

            const handleContinue = async () => {
              if (step === 6) {
                const existingFileUrl = getValues('studyMatrixFileUrl');
                if (!existingFileUrl) {
                  const file = getValues('studyMatrixFile');
                  if (!file) {
                    goNext();
                    return;
                  }

                  try {
                    setIsUploadingMatrix(true);
                    const fileUrl = await uploadApi.uploadFile({ file });
                    setValue('studyMatrixFileUrl', fileUrl, {
                      shouldValidate: true,
                    });
                    setValue('studyMatrixFileName', file.name, {
                      shouldValidate: true,
                    });
                    setValue(
                      'studyMatrixFileType',
                      file.type || 'application/octet-stream',
                      { shouldValidate: true },
                    );
                    setValue('studyMatrixFileSize', file.size, {
                      shouldValidate: true,
                    });
                    setValue('studyMatrixFile', undefined, {
                      shouldValidate: false,
                    });
                  } catch (error: any) {
                    toast.error('Erro ao enviar matriz curricular', {
                      description:
                        error?.response?.data?.message ||
                        error?.message ||
                        'Tente novamente em instantes.',
                    });
                    return;
                  } finally {
                    setIsUploadingMatrix(false);
                  }
                }
              }

              const fields = stepFieldMap[step];
              if (fields.length > 0) {
                const fieldsToValidate =
                  step === 6 && getValues('studyMatrixFileUrl') ? [] : fields;
                if (fieldsToValidate.length > 0) {
                  const valid = await trigger(fieldsToValidate as any);
                  if (!valid) return;
                }
              }

              if (step < TOTAL_STEPS) {
                goNext();
                return;
              }

              await handleSubmit(async () => {
                await finishOnboarding();
              })();
            };

            return (
              <>
                <div className='h-1 w-full bg-muted dark:bg-white/10'>
                  <div
                    className='h-full bg-primary transition-all duration-300'
                    style={{ width: `${progress}%` }}
                  />
                </div>

                <DialogHeader className='border-b border-border px-5 py-3 dark:border-white/10'>
                  <DialogTitle className='flex items-center gap-2 text-lg font-medium text-muted-foreground'>
                    <span className='flex size-9 items-center justify-center rounded-xl bg-primary/15'>
                      <SparklesIcon className='size-4 text-primary' />
                    </span>
                    Passo {step} de {TOTAL_STEPS}
                  </DialogTitle>
                  <DialogDescription className='sr-only'>
                    Onboarding obrigatório
                  </DialogDescription>
                </DialogHeader>

                <div className='max-h-[64vh] overflow-y-auto px-5 py-5'>
                  {step === 1 && <WelcomeStep />}
                  {step === 2 && <FeaturesStep />}
                  {step === 3 && (
                    <PersonalInfoStep
                      register={register as any}
                      errors={formState.errors as any}
                      setValue={setValue as any}
                      watch={watch as any}
                    />
                  )}
                  {step === 4 && (
                    <ObjectiveStep
                      register={register as any}
                      errors={formState.errors as any}
                      setValue={setValue as any}
                      watch={watch as any}
                    />
                  )}
                  {step === 5 && (
                    <DifficultiesStep
                      register={register as any}
                      errors={formState.errors as any}
                      setValue={setValue as any}
                      watch={watch as any}
                    />
                  )}
                  {step === 6 && (
                    <MatrixStep
                      register={register as any}
                      errors={formState.errors as any}
                      setValue={setValue as any}
                      watch={watch as any}
                      isUploading={isUploadingMatrix}
                    />
                  )}
                  {step === 7 && (
                    <IntegrationsStep
                      isGoogleConnected={isGoogleConnected}
                      isGoogleCalendarEnabled={env.ENABLE_GOOGLE_CALENDAR}
                      onConnect={async () => {
                        if (!env.ENABLE_GOOGLE_CALENDAR) {
                          return;
                        }
                        try {
                          if (studentId) {
                            saveOnboardingDraft(studentId, {
                              step,
                              data: {
                                preferredName: getValues('preferredName'),
                                birthDate: getValues('birthDate'),
                                objective: getValues('objective'),
                                difficulties: getValues('difficulties'),
                                studyMatrixFileUrl:
                                  getValues('studyMatrixFileUrl'),
                                studyMatrixFileName: getValues(
                                  'studyMatrixFileName',
                                ),
                                studyMatrixFileType: getValues(
                                  'studyMatrixFileType',
                                ),
                                studyMatrixFileSize: getValues(
                                  'studyMatrixFileSize',
                                ),
                                googleCalendarRefreshToken: getValues(
                                  'googleCalendarRefreshToken',
                                ),
                              },
                              pendingGoogleConnect: true,
                              updatedAt: Date.now(),
                            });
                          }

                          const returnTo = `${location.pathname}${location.search}`;
                          const { url } = await getAuthUrl(studentId, returnTo);
                          window.location.href = url;
                        } catch {
                          toast.error(
                            'Não foi possível iniciar conexão com Google Calendar.',
                          );
                        }
                      }}
                    />
                  )}
                </div>

                <div className='flex items-center justify-between border-t border-border px-5 py-3 dark:border-white/10'>
                  <div className='flex items-center gap-2'>
                    <Button
                      variant='ghost'
                      size='sm'
                      onClick={goBack}
                      disabled={
                        step === 1 ||
                        submitMutation.isPending ||
                        isUploadingMatrix
                      }
                      leftIcon={<ArrowLeft01Icon className='size-4' />}
                      className='text-muted-foreground'
                      type='button'
                    >
                      Voltar
                    </Button>
                    {studentId && (
                      <Button
                        variant='outline'
                        size='sm'
                        className='border-border text-muted-foreground hover:bg-muted dark:border-white/20 dark:hover:bg-white/10 dark:hover:text-white'
                        type='button'
                        onClick={() =>
                          navigate(
                            `${paths.student.settings.getHref(studentId)}?onboardingSettings=1`,
                          )
                        }
                        disabled={submitMutation.isPending || isUploadingMatrix}
                      >
                        Ir para configurações
                      </Button>
                    )}
                  </div>

                  <Button
                    size='sm'
                    onClick={handleContinue}
                    isLoading={submitMutation.isPending || isUploadingMatrix}
                    disabled={submitMutation.isPending || isUploadingMatrix}
                    rightIcon={
                      step === TOTAL_STEPS ? (
                        <CheckmarkCircle02Icon className='size-4' />
                      ) : (
                        <ArrowRight01Icon className='size-4' />
                      )
                    }
                    type='button'
                  >
                    {step === TOTAL_STEPS ? 'Finalizar' : 'Continuar'}
                  </Button>
                </div>
              </>
            );
          }}
        </Form>
      </DialogContent>
    </Dialog>
  );
};
