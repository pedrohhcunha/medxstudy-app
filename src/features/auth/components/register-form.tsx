import { PrivacyPolicyDialog } from '@/components/legal/privacy-policy-dialog';
import { TermsOfServiceDialog } from '@/components/legal/terms-of-service-dialog';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Form, Input, MaskedInput, Select } from '@/components/ui/form';
import { toast } from '@/components/ui/sonner';
import { paths } from '@/config/paths';
import { studentSignUpSchema, useStudentSignUp } from '@/lib/auth';
import { phoneMask } from '@/lib/masks';
import { BRAZILIAN_STATES, type BrazilianStateCode } from '@/lib/states';
import { Link } from 'react-router';
import { z } from 'zod';

type RegisterFormProps = {
  onSuccess: () => void;
};

const registerFormSchema = studentSignUpSchema.extend({
  acceptTerms: z.boolean().refine((val) => val === true, {
    message: 'Você deve aceitar os termos e política de privacidade',
  }),
});

export const RegisterForm = ({ onSuccess }: RegisterFormProps) => {
  const signup = useStudentSignUp({
    onSuccess,
    onError: (error) => {
      toast.error('Erro no cadastro', {
        description: error.message || 'Ocorreu um erro ao tentar cadastrar.',
      });
    },
  });

  return (
    <div className='flex flex-col gap-6'>
      <Form
        onSubmit={(values) => {
          if (values.password !== values.confirmPassword) {
            toast.error('As senhas devem corresponder');
            return;
          }
          signup.mutate(values);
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
        {({ register, formState, setValue, watch, control }) => (
          <div className='space-y-4'>
            <Input
              label='Nome completo'
              type='text'
              placeholder='Seu nome completo'
              error={formState.errors['fullName']}
              registration={register('fullName')}
            />

            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
              <Input
                label='E-mail'
                type='email'
                placeholder='seuemail@universidade.edu.br'
                error={formState.errors['email']}
                registration={register('email')}
              />
              <MaskedInput
                label='Telefone'
                name='phone'
                control={control}
                mask={phoneMask}
                error={formState.errors['phone']}
                placeholder='(99) 99999-9999'
              />
            </div>

            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
              <Input
                label='Senha'
                type='password'
                placeholder='Crie uma senha segura'
                error={formState.errors['password']}
                registration={register('password')}
              />
              <Input
                label='Confirme a senha'
                type='password'
                placeholder='Repita a senha'
                error={formState.errors['confirmPassword']}
                registration={register('confirmPassword')}
              />
            </div>

            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
              <Input
                label='Faculdade/Universidade'
                type='text'
                placeholder='Nome da instituição'
                error={formState.errors['university']}
                registration={register('university')}
              />
              <Select
                label='Estado (UF)'
                error={formState.errors['state'] as any}
                registration={register('state')}
                options={
                  BRAZILIAN_STATES as Array<{ label: string; value: string }>
                }
                placeholder='Selecione o estado'
              />
            </div>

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
                  className='text-xs text-muted-foreground cursor-pointer'
                >
                  Aceito os{' '}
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
                  <p className='text-xs text-destructive'>
                    {formState.errors['acceptTerms'].message}
                  </p>
                )}
              </div>
            </div>
            <Button
              isLoading={signup.isPending}
              type='submit'
              className='w-full h-12 bg-linear-to-r from-primary to-primary-lighter hover:from-primary/90 hover:to-primary text-white font-semibold rounded-xl transition-all shadow-[0_0_20px_rgba(27,100,211,0.3)] hover:shadow-[0_0_30px_rgba(27,100,211,0.5)] text-base flex items-center justify-center gap-2 group'
            >
              Criar conta
            </Button>
          </div>
        )}
      </Form>

      <div className='relative'>
        <div className='absolute inset-0 flex items-center'>
          <div className='w-full border-t border-secondary/30'></div>
        </div>
        <div className='relative flex justify-center text-xs uppercase'>
          <span className='bg-card px-2 text-muted-foreground'>ou</span>
        </div>
      </div>

      <Link to={paths.auth.login.getHref()}>
        <Button
          variant='outline'
          className='w-full h-12 border-secondary/50 hover:border-primary hover:bg-primary/5 rounded-xl font-medium'
        >
          Fazer login
        </Button>
      </Link>
    </div>
  );
};
