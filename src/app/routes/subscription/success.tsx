import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import {
  ArrowRight01Icon,
  CheckmarkCircle02Icon,
  Home01Icon,
} from 'hugeicons-react';
import { useQueryClient } from '@tanstack/react-query';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { paths } from '@/config/paths';
import { useUser } from '@/lib/auth';
import { Role, type User } from '@/types/api';

const resolveStudentId = (user?: User | null): string | undefined => {
  const studentField = user?.studentId as unknown;
  if (!studentField) {
    return undefined;
  }

  if (typeof studentField === 'string') {
    return studentField;
  }

  if (
    typeof studentField === 'object' &&
    studentField !== null &&
    '_id' in (studentField as Record<string, unknown>)
  ) {
    const value = (studentField as Record<string, unknown>)._id;
    if (typeof value === 'string') {
      return value;
    }
  }

  return undefined;
};

const SubscriptionSuccessRoute = () => {
  const [params] = useSearchParams();
  const sessionId = params.get('session_id');
  const navigate = useNavigate();
  const { data: user } = useUser();
  const queryClient = useQueryClient();
  const [isRedirecting, setIsRedirecting] = useState(false);
  const hasAutoRedirected = useRef(false);

  const studentId = useMemo(() => resolveStudentId(user), [user]);

  useEffect(() => {
    if (!user?._id || hasAutoRedirected.current) {
      return;
    }

    let isCancelled = false;

    const autoRedirect = async () => {
      setIsRedirecting(true);

      await queryClient.invalidateQueries({
        queryKey: ['subscription-status', user._id],
      });

      await queryClient.refetchQueries({
        queryKey: ['subscription-status', user._id],
        exact: true,
      });

      if (isCancelled) {
        return;
      }

      hasAutoRedirected.current = true;

      if (user.role === Role.STUDENT && studentId) {
        navigate(paths.student.home.getHref(studentId), { replace: true });
        return;
      }

      if (user.role === Role.ADMINISTRATOR) {
        navigate(paths.app.dashboard.getHref(), { replace: true });
        return;
      }

      navigate(paths.auth.login.getHref(), { replace: true });
    };

    autoRedirect();

    return () => {
      isCancelled = true;
    };
  }, [navigate, queryClient, studentId, user?._id, user?.role]);

  const goToPlatform = () => {
    if (user?.role === Role.STUDENT && studentId) {
      navigate(paths.student.home.getHref(studentId), { replace: true });
      return;
    }

    if (user?.role === Role.ADMINISTRATOR) {
      navigate(paths.app.dashboard.getHref(), { replace: true });
      return;
    }

    navigate(paths.auth.login.getHref(), { replace: true });
  };

  return (
    <div className='flex min-h-screen w-full items-center justify-center bg-background px-4'>
      <div className='w-full max-w-md'>
        <Card className='shadow-lg'>
          <CardHeader className='items-center text-center'>
            <div className='mb-4 flex w-full items-center justify-center'>
              <div className='flex size-16 items-center justify-center rounded-full bg-primary text-primary-foreground'>
                <CheckmarkCircle02Icon className='size-10' />
              </div>
            </div>
            <CardTitle className='text-2xl'>
              {sessionId ? 'Assinatura confirmada!' : 'Assinatura quase lá'}
            </CardTitle>
            <CardDescription className='mt-2 text-muted-foreground'>
              {sessionId
                ? 'Obrigado! Sua assinatura foi processada com sucesso.'
                : 'Sessão não encontrada, mas sua assinatura pode ter sido atualizada. Confira seu plano para confirmar.'}
            </CardDescription>
            {sessionId && (
              <div className='mt-3 rounded bg-muted p-2 text-xs font-mono text-muted-foreground'>
                ID: {sessionId.slice(-8)}
              </div>
            )}
          </CardHeader>
          <CardContent className='flex flex-col gap-3'>
            <Button
              onClick={goToPlatform}
              className='w-full'
              rightIcon={<ArrowRight01Icon className='size-4' />}
              disabled={isRedirecting}
            >
              {isRedirecting ? 'Redirecionando...' : 'Ir para a plataforma'}
            </Button>
            <Button
              variant='secondary'
              onClick={() => navigate(paths.home.getHref(), { replace: true })}
              className='w-full'
              leftIcon={<Home01Icon className='size-4' />}
              disabled={isRedirecting}
            >
              Ir para o início
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SubscriptionSuccessRoute;

export const clientLoader = () => async () => {
  return null;
};
