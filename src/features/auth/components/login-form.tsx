import { Button } from '@/components/ui/button';
import { Form, Input } from '@/components/ui/form';
import { paths } from '@/config/paths';
import { useLogin, loginInputSchema } from '@/lib/auth';
import { Role, type User } from '@/types/api';
import { Link, useNavigate } from 'react-router';

type LoginFormProps = {
  redirectTo: string | null | undefined;
};

export const LoginForm = ({ redirectTo }: LoginFormProps) => {
  const navigate = useNavigate();
  const login = useLogin({
    onSuccess: (user: User | null | undefined) => {
      if (!user) return;

      let targetPath = paths.app.dashboard.getHref();

      if (user.role === Role.STUDENT) {
        targetPath = paths.student.dashboard.getHref(user.studentId?._id!);
      }

      navigate(redirectTo ?? targetPath, { replace: true });
    },
  });

  return (
    <div className='flex flex-col gap-6'>
      <Form
        onSubmit={(values) => {
          login.mutate(values);
        }}
        schema={loginInputSchema}
      >
        {({ register, formState }) => (
          <div className='space-y-4'>
            <Input
              type='email'
              label='E-mail'
              placeholder='seuemail@universidade.edu.br'
              error={formState.errors['email']}
              registration={register('email')}
            />

            <Input
              type='password'
              label='Senha'
              placeholder='Digite sua senha'
              error={formState.errors['password']}
              registration={register('password')}
            />

            <div className='flex justify-end'>
              <Link to={paths.auth.forgotPassword.getHref()}>
                <Button variant='link' type='button'>
                  Esqueceu sua senha?
                </Button>
              </Link>
            </div>

            <Button
              isLoading={login.isPending}
              type='submit'
              className='w-full h-12 bg-linear-to-r from-primary to-primary-lighter hover:from-primary/90 hover:to-primary text-white font-semibold rounded-xl transition-all shadow-[0_0_20px_rgba(27,100,211,0.3)] hover:shadow-[0_0_30px_rgba(27,100,211,0.5)] text-base flex items-center justify-center gap-2 group'
            >
              Entrar na plataforma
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

      <Link to={paths.auth.register.getHref()}>
        <Button
          variant='secondary'
          className='w-full h-12 border-secondary/50 hover:border-primary hover:bg-primary/5 rounded-xl font-medium'
        >
          Crie uma conta
        </Button>
      </Link>
    </div>
  );
};
