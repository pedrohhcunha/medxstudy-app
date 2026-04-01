import { Button } from '@/components/ui/button';
import { Form, Input } from '@/components/ui/form';
import { toast } from '@/components/ui/sonner';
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

      if (user.role === Role.STUDENT) {
        navigate(paths.student.home.getHref(user.studentId?._id!), {
          replace: true,
        });
        return;
      }

      const safeRedirectTo = redirectTo?.startsWith('/') ? redirectTo : null;
      navigate(safeRedirectTo ?? paths.app.dashboard.getHref(), {
        replace: true,
      });
    },
    onError: (error: any) => {
      toast.error('Erro!', {
        description:
          error.response?.data?.message ||
          error.message ||
          'Email ou senha incorretos.',
      });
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
              className='w-full h-12 bg-primary hover:bg-primary/90 text-white font-semibold rounded-xl transition-all border-primary shadow-sm hover:shadow-md text-base flex items-center justify-center gap-2 group'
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
          variant='outline'
          className='w-full h-12 bg-white hover:bg-white/90 text-black hover:text-black font-semibold rounded-xl transition-all border-border shadow-sm hover:shadow-md text-base flex items-center justify-center gap-2 group'
        >
          Crie uma conta
        </Button>
      </Link>
    </div>
  );
};
