import { useState } from 'react';
import { Navigate, useSearchParams } from 'react-router';
import {
  ArrowRight01Icon,
  BrainIcon,
  Calendar03Icon,
  CheckmarkCircle02Icon,
  CreditCardIcon,
  NotebookIcon,
  ShieldKeyIcon,
  SparklesIcon,
  TestTube01Icon,
} from 'hugeicons-react';

import icon from '@/assets/images/medx.png';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { paths } from '@/config/paths';
import { useUser } from '@/lib/auth';
import {
  hasActiveSubscription,
  useCreateCheckoutSession,
  useSubscriptionStatus,
  useAvailablePlans,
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

const paywallFeatures = [
  {
    label: 'DNX - tutor inteligente ilimitado',
    icon: SparklesIcon,
  },
  {
    label: 'Modos THINK, TEST e SIM',
    icon: BrainIcon,
  },
  {
    label: 'Notas com IA integrada',
    icon: NotebookIcon,
  },
  {
    label: 'Agenda inteligente com Google Calendar',
    icon: Calendar03Icon,
  },
  {
    label: 'Personalização da experiência de estudo',
    icon: ShieldKeyIcon,
  },
  {
    label: 'Novos recursos e melhorias contínuas',
    icon: TestTube01Icon,
  },
];

const SubscriptionPaywallRoute = () => {
  const [searchParams] = useSearchParams();
  const { data: user, isLoading: isLoadingUser } = useUser();
  const redirectTo = searchParams.get('redirectTo');
  const studentId = resolveStudentId(user);

  const subscription = useSubscriptionStatus(user ?? undefined);
  const { data: plans, isLoading: isLoadingPlans } = useAvailablePlans();
  const { mutate: createCheckout, isPending: isCreatingCheckout } =
    useCreateCheckoutSession();

  const [selectedPlanInterval, setSelectedPlanInterval] = useState<
    'year' | 'month'
  >('month');

  if (isLoadingUser) {
    return (
      <div className='flex min-h-screen items-center justify-center bg-background'>
        <div className='size-10 animate-spin rounded-full border-2 border-primary/20 border-t-primary' />
      </div>
    );
  }

  if (!user) {
    return (
      <Navigate
        to={paths.auth.login.getHref(paths.subscription.paywall.path)}
        replace
      />
    );
  }

  if (user.role === Role.ADMINISTRATOR) {
    return <Navigate to={paths.app.dashboard.getHref()} replace />;
  }

  if (!studentId) {
    return (
      <Navigate
        to={paths.auth.login.getHref(paths.subscription.paywall.path)}
        replace
      />
    );
  }

  if (subscription.isLoading || isLoadingPlans) {
    return (
      <div className='flex min-h-screen items-center justify-center bg-background'>
        <div className='size-10 animate-spin rounded-full border-2 border-primary/20 border-t-primary' />
      </div>
    );
  }

  if (hasActiveSubscription(subscription.data)) {
    return (
      <Navigate
        to={redirectTo || paths.student.home.getHref(studentId)}
        replace
      />
    );
  }

  const trialDays =
    subscription.data?.trialDaysRemaining &&
    subscription.data.trialDaysRemaining > 0
      ? subscription.data.trialDaysRemaining
      : 7;

  const availablePlans = plans ?? [];
  const selectedPlan =
    availablePlans.find((p) => p.interval === selectedPlanInterval) ||
    availablePlans[0];

  const handleCheckout = () => {
    if (selectedPlan?.id) {
      createCheckout(selectedPlan.id);
    }
  };

  const formatPrice = (amount: number) => {
    const formatted = (amount / 100).toFixed(2).replace('.', ',');
    return formatted.split(',');
  };

  return (
    <div className='relative min-h-screen overflow-hidden bg-background px-4 py-8 md:py-12'>
      <div className='pointer-events-none absolute inset-0 opacity-70'>
        <div className='absolute inset-x-0 top-0 h-80 bg-gradient-to-b from-primary/10 via-primary/5 to-transparent' />
      </div>

      <div className='relative mx-auto w-full max-w-3xl'>
        <Card className='overflow-hidden border-border/70 bg-card/95 shadow-2xl pt-0'>
          <CardHeader className='relative border-b border-border/60 bg-gradient-to-b from-primary/10 via-background to-background p-6 text-center md:p-10'>
            <div className='absolute right-4 top-4 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary md:right-6 md:top-6'>
              {trialDays} dias grátis
            </div>

            <div className='mx-auto mb-5 flex size-16 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 p-3 shadow-sm'>
              <img
                src={icon}
                alt='MedXStudy'
                className='h-full w-full object-contain'
              />
            </div>

            <h1 className='text-3xl font-bold tracking-tight text-foreground md:text-4xl'>
              Desbloqueie todo o potencial
            </h1>
            <p className='mx-auto mt-3 max-w-xl text-sm text-muted-foreground md:text-base'>
              Comece agora com {trialDays} dias grátis. Cancele quando quiser.
            </p>
          </CardHeader>

          <CardContent className='space-y-6 p-6 md:space-y-8 md:p-8'>
            {availablePlans.length > 0 && (
              <div className='flex gap-2 p-1.5 mx-auto bg-muted/50 border border-border/40 rounded-2xl w-fit items-center shadow-inner'>
                {availablePlans.map((plan) => (
                  <button
                    key={plan.id}
                    onClick={() =>
                      setSelectedPlanInterval(plan.interval as 'month' | 'year')
                    }
                    className={`px-8 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer flex items-center gap-2 ${
                      selectedPlan?.id === plan.id
                        ? 'bg-background shadow-md text-primary ring-1 ring-border/10'
                        : 'text-muted-foreground hover:bg-muted/80 hover:text-foreground'
                    }`}
                  >
                    {plan.nickname}
                    {plan.interval === 'year' && (
                      <span className='inline-flex items-center rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-600 ring-1 ring-inset ring-emerald-500/20'>
                        ECONOMIZE
                      </span>
                    )}
                  </button>
                ))}
              </div>
            )}

            <div className='rounded-2xl border border-border/70 bg-background/70 p-5 text-center md:p-6'>
              {selectedPlan ? (
                <>
                  {selectedPlan.metadata?.original_price && (
                    <p className='text-sm line-through text-muted-foreground mb-1'>
                      De{' '}
                      {new Intl.NumberFormat('pt-BR', {
                        style: 'currency',
                        currency: 'BRL',
                      }).format(
                        Number(selectedPlan.metadata.original_price) / 100,
                      )}{' '}
                      por:
                    </p>
                  )}
                  <p className='text-muted-foreground transition-all'>
                    <span className='align-middle text-lg'>R$</span>{' '}
                    <span className='text-5xl font-bold text-foreground md:text-6xl'>
                      {formatPrice(selectedPlan.unit_amount)[0]}
                    </span>
                    <span className='align-baseline text-2xl font-semibold text-foreground'>
                      ,{formatPrice(selectedPlan.unit_amount)[1]}
                    </span>
                    <span className='ml-1 text-lg'>
                      /{selectedPlan.interval === 'year' ? 'ano' : 'mês'}
                    </span>
                  </p>
                  <p className='mt-1 text-sm text-muted-foreground md:text-base'>
                    Acesso completo a todas as funcionalidades
                  </p>
                </>
              ) : (
                <p className='text-muted-foreground py-4'>
                  Carregando planos...
                </p>
              )}
            </div>

            <ul className='space-y-3'>
              {paywallFeatures.map((feature) => (
                <li
                  key={feature.label}
                  className='flex items-center gap-3 rounded-xl border border-border/40 bg-background/60 px-3 py-2.5'
                >
                  <span className='flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary'>
                    <feature.icon className='size-5' />
                  </span>
                  <span className='text-sm text-foreground md:text-base'>
                    {feature.label}
                  </span>
                  <CheckmarkCircle02Icon className='ml-auto size-5 shrink-0 text-emerald-500' />
                </li>
              ))}
            </ul>

            <Button
              size='lg'
              className='h-12 w-full text-base font-semibold md:h-14 md:text-lg'
              onClick={handleCheckout}
              disabled={!selectedPlan}
              isLoading={isCreatingCheckout}
              leftIcon={<CreditCardIcon className='size-4' />}
              rightIcon={<ArrowRight01Icon className='size-5' />}
            >
              {isCreatingCheckout
                ? 'Redirecionando...'
                : 'Começar teste grátis'}
            </Button>

            <p className='text-center text-xs text-muted-foreground md:text-sm'>
              7 dias grátis. Pagamento seguro via Stripe. Cancele quando quiser.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SubscriptionPaywallRoute;

export const clientLoader = () => async () => {
  return null;
};
