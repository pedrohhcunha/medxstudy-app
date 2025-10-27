import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Form, Input, Select } from '@/components/ui/form';
import { Checkbox } from '@/components/ui/checkbox';
import { StepIndicator } from '@/components/ui/stepper';
import { paths } from '@/config/paths';
import { useStudentSignUp, studentSignUpSchema } from '@/lib/auth';
import { z } from 'zod';
import { BRAZILIAN_STATES, type BrazilianStateCode } from '@/lib/states';
import { Link } from 'react-router';
import { toast } from '@/components/ui/sonner';
import { PrivacyPolicyDialog } from '@/components/legal/privacy-policy-dialog';
import { TermsOfServiceDialog } from '@/components/legal/terms-of-service-dialog';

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

  const handleNextStep = async (trigger?: any) => {
    const fieldsByStep: Record<number, string[]> = {
      1: ['fullName', 'email', 'password'],
      2: ['course', 'semester', 'state', 'acceptTerms'],
    };

    if (trigger) {
      const isValid = await trigger(fieldsByStep[currentStep], {
        shouldFocus: true,
      });
      if (!isValid) return;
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
        onSubmit={(values) => {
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
            password: '',
            course: '',
            semester: '',
            state: '' as BrazilianStateCode,
            acceptTerms: false,
          },
        }}
      >
        {(form) => {
          const { register, formState, trigger, setValue, watch } = form;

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
                  </div>
                )}

                {currentStep === 2 && (
                  <div className='space-y-4 animate-in fade-in duration-300'>
                    <Input
                      label='Curso'
                      type='text'
                      placeholder='Digite seu curso'
                      error={
                        formState.touchedFields.course
                          ? formState.errors['course']
                          : undefined
                      }
                      registration={{
                        ...register('course'),
                      }}
                    />
                    <Input
                      label='Semestre'
                      type='text'
                      placeholder='Digite seu semestre (ex: 1º Semestre)'
                      error={
                        formState.touchedFields.semester
                          ? formState.errors['semester']
                          : undefined
                      }
                      registration={{
                        ...register('semester'),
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
                            setValue('acceptTerms', checked as boolean);
                          }}
                          className='mt-0.5'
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
                          {formState.touchedFields.acceptTerms &&
                            formState.errors['acceptTerms'] && (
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
                    onClick={() => handleNextStep(trigger)}
                    className='min-w-24 bg-primary hover:bg-primary/90'
                  >
                    Próximo
                  </Button>
                ) : (
                  <Button
                    type='submit'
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
