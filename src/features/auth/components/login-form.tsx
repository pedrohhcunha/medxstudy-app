import { Button } from '@/components/ui/button';
// import { Checkbox } from '@/components/ui/checkbox';
import { Form, Input } from '@/components/ui/form';
import { paths } from '@/config/paths';
import { useLogin, loginInputSchema } from '@/lib/auth';
import { Link } from 'react-router';

type LoginFormProps = {
  onSuccess: () => void;
};

export const LoginForm = ({ onSuccess }: LoginFormProps) => {
  const login = useLogin({
    onSuccess,
  });

  return (
    <div className='flex flex-col gap-0'>
      <div className='flex flex-col mb-6'>
        <h1 className='text-2xl font-bold'>Bem vindo</h1>
        <p className='text-sm text-muted-foreground'>
          Faça login para continuar
        </p>
      </div>
      <Form
        onSubmit={(values) => {
          login.mutate(values);
        }}
        schema={loginInputSchema}
      >
        {({ register, formState }) => (
          <>
            <Input
              type='email'
              placeholder='Email'
              error={formState.errors['email']}
              registration={register('email')}
            />
            <Input
              type='password'
              placeholder='Senha'
              error={formState.errors['password']}
              registration={register('password')}
            />
            {/* <div className='flex items-center justify-between pb-2'>
              <label className='inline-flex items-center gap-2 text-sm text-muted-foreground'>
                <Checkbox id='remember' />
                <span>Lembrar senha</span>
              </label>
            </div> */}
            <div className='space-y-4'>
              <Button
                isLoading={login.isPending}
                type='submit'
                className='w-full bg-primary hover:bg-primary/90'
              >
                Entrar
              </Button>

              <div className='flex justify-center'>
                <Link to={paths.auth.forgotPassword.getHref()}>
                  <Button
                    variant='link'
                    className='text-sm text-muted-foreground hover:text-primary'
                  >
                    Esqueceu sua senha?
                  </Button>
                </Link>
              </div>
            </div>
          </>
        )}
      </Form>

      <div className='flex flex-col items-center gap-3 pt-6 mt-6 border-t'>
        <p className='text-sm text-muted-foreground'>
          Ainda não tem uma conta?
        </p>
        <Link to={paths.auth.register.getHref()}>
          <Button variant='outline' className='w-full'>
            Cadastre-se como estudante
          </Button>
        </Link>
      </div>
    </div>
  );
};
