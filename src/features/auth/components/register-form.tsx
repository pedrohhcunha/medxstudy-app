import { PrivacyPolicyDialog } from '@/components/legal/privacy-policy-dialog';
import { TermsOfServiceDialog } from '@/components/legal/terms-of-service-dialog';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Form, Input, MaskedInput, Select } from '@/components/ui/form';
import { toast } from '@/components/ui/sonner';
import { StepIndicator } from '@/components/ui/stepper';
import { paths } from '@/config/paths';
import { studentSignUpSchema, useStudentSignUp } from '@/lib/auth';
import { phoneMask } from '@/lib/masks';
import { BRAZILIAN_STATES, type BrazilianStateCode } from '@/lib/states';
import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { z } from 'zod';

type RegisterFormProps = {
  onSuccess: () => void;
};

const STEPS = [
  {
    id: 1,
    label: 'Dados Pessoais',
    description: 'Primeiro, vamos começar com seus dados pessoais',
  },
  {
    id: 2,
    label: 'Dados Acadêmicos',
    description: 'Agora nos conte sobre seus dados acadêmicos',
  },
];

const registerFormSchema = studentSignUpSchema.extend({
  acceptTerms: z.boolean().refine((val) => val === true, {
    message: 'Você deve aceitar os termos e política de privacidade',
  }),
});

export const RegisterForm = ({ onSuccess }: RegisterFormProps) => {
  const [currentStep, setCurrentStep] = useState(1);

  const signup = useStudentSignUp({
    onSuccess,
    onError: (error) => {
      toast.error('Erro no cadastro', {
        description: error.message || 'Ocorreu um erro ao tentar cadastrar.',
      });
    },
  });

  const handleNextStep = async (
    trigger?: any,
    validateCurrentStep?: () => boolean
  ) => {
    const fieldsByStep: Record<number, string[]> = {
      1: ['fullName', 'email', 'phone', 'password', 'confirmPassword'],
      2: ['university', 'state', 'acceptTerms'],
    };

    if (trigger) {
      const isValid = await trigger(fieldsByStep[currentStep], {
        shouldFocus: true,
      });
      if (!isValid) return;
    }

    if (validateCurrentStep && !validateCurrentStep()) {
      return;
    }

    if (currentStep < STEPS.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className='flex flex-col gap-8'>
      <div className='flex flex-col'>
        <h1 className='text-2xl font-semibold text-center'>Cadastre-se</h1>
      </div>

      <StepIndicator steps={STEPS} activeStep={currentStep - 1} />

      <Form
        onSubmit={async (values) => {
          if (currentStep === STEPS.length) {
            signup.mutate(values);
          }
        }}
        schema={registerFormSchema}
        options={{
          mode: 'onTouched',
          defaultValues: {
            fullName: '',
            email: '',
            phone: '',
            password: '',
            confirmPassword: '',
            university: '',
            state: '' as BrazilianStateCode,
            acceptTerms: false,
          },
        }}
      >
        {(form) => {
          const {
            register,
            formState,
            trigger,
            setValue,
            watch,
            setError,
            clearErrors,
            getValues,
            control,
          } = form;
          useEffect(() => {
            register('acceptTerms');
          }, [register]);

          const validateCurrentStep = () => {
            if (currentStep === 1) {
              const password = getValues('password');
              const confirmPassword = getValues('confirmPassword');
              if (password !== confirmPassword) {
                setError('confirmPassword', {
                  type: 'manual',
                  message: 'As senhas devem corresponder',
                });
                return false;
              }
              clearErrors('confirmPassword');
            }
            return true;
          };

          const handleCreateAccount = async () => {
            // Validar todos os campos do step 2
            const isValid = await trigger(
              ['university', 'state', 'acceptTerms'],
              {
                shouldFocus: true,
              }
            );

            if (isValid) {
              const values = getValues();
              signup.mutate(values);
            }
          };

          return (
            <>
              <div className='space-y-4 min-h-[300px]'>
                {currentStep === 1 && (
                  <div className='space-y-4 animate-in fade-in duration-300'>
                    <Input
                      label='Nome Completo'
                      type='text'
                      placeholder='Digite seu nome completo'
                      error={
                        formState.touchedFields.fullName
                          ? formState.errors['fullName']
                          : undefined
                      }
                      registration={{
                        ...register('fullName'),
                      }}
                    />
                    <MaskedInput
                      label='Telefone'
                      name='phone'
                      control={control}
                      mask={phoneMask}
                      error={formState.errors['phone']}
                      placeholder='Digite seu telefone'
                    />
                    <Input
                      label='Email'
                      type='email'
                      placeholder='Digite seu email'
                      error={
                        formState.touchedFields.email
                          ? formState.errors['email']
                          : undefined
                      }
                      registration={{
                        ...register('email'),
                      }}
                    />
                    <Input
                      label='Senha'
                      type='password'
                      placeholder='Digite uma senha segura'
                      error={
                        formState.touchedFields.password
                          ? formState.errors['password']
                          : undefined
                      }
                      registration={{
                        ...register('password'),
                      }}
                    />
                    <Input
                      label='Confirmação de Senha'
                      type='password'
                      placeholder='Confirme sua senha'
                      error={
                        formState.touchedFields.confirmPassword
                          ? formState.errors['confirmPassword']
                          : undefined
                      }
                      registration={{
                        ...register('confirmPassword'),
                      }}
                    />
                  </div>
                )}

                {currentStep === 2 && (
                  <div className='space-y-4 animate-in fade-in duration-300'>
                    <Input
                      label='Faculdade/Universidade'
                      type='text'
                      placeholder='Digite o nome da faculdade ou universidade'
                      error={
                        formState.touchedFields.university
                          ? formState.errors['university']
                          : undefined
                      }
                      registration={{
                        ...register('university'),
                      }}
                    />
                    <Select
                      label='Estado (UF)'
                      error={
                        formState.touchedFields.state
                          ? (formState.errors['state'] as any)
                          : undefined
                      }
                      registration={{
                        ...register('state'),
                      }}
                      options={
                        BRAZILIAN_STATES as Array<{
                          label: string;
                          value: string;
                        }>
                      }
                      placeholder='Selecione o estado'
                    />
                    <div className='pt-4'>
                      <div className='flex items-start space-x-2'>
                        <Checkbox
                          id='acceptTerms'
                          checked={watch('acceptTerms') || false}
                          onCheckedChange={(checked) => {
                            setValue('acceptTerms', checked === true, {
                              shouldDirty: true,
                              shouldTouch: true,
                              shouldValidate: true,
                            });
                          }}
                          className='mt-0.5'
                          aria-invalid={
                            formState.errors['acceptTerms'] ? 'true' : 'false'
                          }
                        />
                        <div className='space-y-1'>
                          <label
                            htmlFor='acceptTerms'
                            className='text-sm text-muted-foreground cursor-pointer'
                          >
                            Eu aceito os{' '}
                            <TermsOfServiceDialog>
                              <button
                                type='button'
                                className='inline m-0 p-0 bg-transparent font-normal text-primary underline-offset-4 hover:underline cursor-pointer align-baseline'
                                onMouseDown={(e) => e.preventDefault()}
                                onClick={(e) => e.stopPropagation()}
                              >
                                Termos de Uso
                              </button>
                            </TermsOfServiceDialog>{' '}
                            e a{' '}
                            <PrivacyPolicyDialog>
                              <button
                                type='button'
                                className='inline m-0 p-0 bg-transparent font-normal text-primary underline-offset-4 hover:underline cursor-pointer align-baseline'
                                onMouseDown={(e) => e.preventDefault()}
                                onClick={(e) => e.stopPropagation()}
                              >
                                Política de Privacidade
                              </button>
                            </PrivacyPolicyDialog>
                          </label>
                          {formState.errors['acceptTerms'] && (
                            <p className='text-sm text-destructive'>
                              {formState.errors['acceptTerms'].message}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className='flex gap-3 justify-between pt-4'>
                <Button
                  type='button'
                  variant='outline'
                  onClick={handlePrevStep}
                  disabled={currentStep === 1}
                  className='min-w-24'
                >
                  Anterior
                </Button>
                {currentStep < STEPS.length ? (
                  <Button
                    type='button'
                    onClick={() => handleNextStep(trigger, validateCurrentStep)}
                    className='min-w-24 bg-primary hover:bg-primary/90'
                  >
                    Próximo
                  </Button>
                ) : (
                  <Button
                    type='button'
                    onClick={handleCreateAccount}
                    isLoading={signup.isPending}
                    className='min-w-24 bg-primary hover:bg-primary/90'
                  >
                    Criar conta
                  </Button>
                )}
              </div>
            </>
          );
        }}
      </Form>

      <div className='flex items-center gap-0 justify-center -mb-14'>
        <p className='text-sm font-medium'>Já tem uma conta?</p>
        <Link to={paths.auth.login.getHref()}>
          <Button variant='link' className='w-full p-0 underline'>
            Faça login
          </Button>
        </Link>
      </div>
    </div>
  );
};
