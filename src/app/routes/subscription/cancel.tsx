import {
  ArrowRight01Icon,
  CancelCircleIcon,
  Home01Icon,
} from 'hugeicons-react';
import { Navigate, useNavigate } from 'react-router';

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
import {
  hasActiveSubscription,
  useSubscriptionStatus,
} from '@/lib/subscription';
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

const SubscriptionCancelRoute = () => {
  const navigate = useNavigate();
  const { data: user, isLoading: isLoadingUser } = useUser();
  const subscription = useSubscriptionStatus(user ?? undefined);
  const studentId = resolveStudentId(user);

  if (isLoadingUser) {
    return (
      <div className='flex min-h-screen items-center justify-center bg-background'>
        <div className='size-10 animate-spin rounded-full border-2 border-primary/20 border-t-primary' />
      </div>
    );
  }

  if (user?.role === Role.STUDENT && subscription.isLoading) {
    return (
      <div className='flex min-h-screen items-center justify-center bg-background'>
        <div className='size-10 animate-spin rounded-full border-2 border-primary/20 border-t-primary' />
      </div>
    );
  }

  if (
    user?.role === Role.STUDENT &&
    hasActiveSubscription(subscription.data) &&
    studentId
  ) {
    return <Navigate to={paths.student.home.getHref(studentId)} replace />;
  }

  const handleGoToPlatform = () => {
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
              <div className='flex size-16 items-center justify-center rounded-full bg-muted text-muted-foreground'>
                <CancelCircleIcon className='size-10' />
              </div>
            </div>
            <CardTitle className='text-2xl'>Assinatura não concluída</CardTitle>
            <CardDescription className='mt-2 text-muted-foreground'>
              Tudo bem - seu checkout foi cancelado e nenhuma cobrança foi
              realizada.
            </CardDescription>
          </CardHeader>
          <CardContent className='flex flex-col gap-3'>
            <Button
              onClick={() =>
                navigate(paths.subscription.paywall.getHref(), {
                  replace: true,
                })
              }
              className='w-full'
              rightIcon={<ArrowRight01Icon className='size-4' />}
            >
              Ver plano novamente
            </Button>
            <Button
              variant='secondary'
              onClick={handleGoToPlatform}
              className='w-full'
              leftIcon={<Home01Icon className='size-4' />}
            >
              Voltar para a plataforma
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SubscriptionCancelRoute;

export const clientLoader = () => async () => {
  return null;
};
