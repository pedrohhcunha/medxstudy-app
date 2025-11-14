import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ConfirmationDialog } from '@/components/ui/dialog/confirmation-dialog/confirmation-dialog';
import { Spinner } from '@/components/ui/spinner';
import {
  SubscriptionStatusEnum,
  useCancelSubscription,
  useCreateCheckoutSession,
  useSubscriptionStatus,
} from '@/lib/subscription';
import type { User } from '@/types/api';
import { Role } from '@/types/api';
import { useQueryClient } from '@tanstack/react-query';
import {
  Alert02Icon,
  Calendar03Icon,
  CancelCircleIcon,
  CreditCardIcon,
  DollarCircleIcon,
  Settings02Icon,
  ShieldKeyIcon,
  StarIcon,
  Time02Icon,
} from 'hugeicons-react';
import { InfoIcon } from 'lucide-react';

type SubscriptionManagementProps = {
  user: User | null | undefined;
};

const formatDate = (value?: string) => {
  if (!value) return null;
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return null;
  }

  return parsed.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
};

export const SubscriptionManagement = ({
  user,
}: SubscriptionManagementProps) => {
  const queryClient = useQueryClient();
  const subscriptionQuery = useSubscriptionStatus(user ?? undefined);

  const { mutate: createCheckout, isPending: isCreatingCheckout } =
    useCreateCheckoutSession();
  const { mutate: cancelSubscription, isPending: isCanceling } =
    useCancelSubscription({
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ['subscription-status', user?._id],
        });
      },
    });

  if (!user || user.role !== Role.STUDENT) {
    return (
      <Card className='max-w-xl'>
        <CardHeader>
          <CardTitle>Assinatura indisponível</CardTitle>
          <CardDescription>
            Apenas estudantes podem gerenciar assinaturas dentro desta área.
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  if (subscriptionQuery.isLoading) {
    return (
      <div className='flex min-h-[320px] items-center justify-center'>
        <Spinner size='lg' />
      </div>
    );
  }

  if (subscriptionQuery.isError) {
    return (
      <Alert variant='destructive' className='max-w-xl'>
        <Alert02Icon className='size-5' />
        <AlertTitle>Não foi possível carregar sua assinatura</AlertTitle>
        <AlertDescription>
          Tente novamente em instantes ou entre em contato com o suporte.
        </AlertDescription>
      </Alert>
    );
  }

  const status = subscriptionQuery.data;
  const trialing = status?.status === SubscriptionStatusEnum.Trialing;
  const isActive = status?.status === SubscriptionStatusEnum.Active;
  const isInactive =
    !status || status.status === SubscriptionStatusEnum.Inactive;
  const isPastDue = status?.status === SubscriptionStatusEnum.PastDue;
  const isUnpaid = status?.status === SubscriptionStatusEnum.Unpaid;
  const isCanceled = status?.status === SubscriptionStatusEnum.Canceled;
  const isIncompleteExpired =
    status?.status === SubscriptionStatusEnum.IncompleteExpired;

  const trialDaysRemaining = status?.trialDaysRemaining ?? 0;
  const currentPeriodStart = formatDate(status?.currentPeriodStart);
  const currentPeriodEnd = formatDate(status?.currentPeriodEnd);

  const currentPeriodEndDate = status?.currentPeriodEnd
    ? new Date(status.currentPeriodEnd)
    : undefined;

  const canStartCheckout =
    isInactive ||
    isPastDue ||
    isUnpaid ||
    isIncompleteExpired ||
    (isCanceled &&
      (!currentPeriodEndDate || currentPeriodEndDate.getTime() <= Date.now()));

  const hasPlan = !!status && !isInactive && !isIncompleteExpired;
  const shouldDisplayCurrentPeriod =
    !trialing && hasPlan && (currentPeriodStart || currentPeriodEnd);

  const statusCard = (() => {
    if (trialing) {
      return {
        icon: StarIcon,
        iconColor: 'text-blue-600 dark:text-blue-300',
        bgColor: 'bg-blue-50 dark:bg-blue-900/40',
        title:
          trialDaysRemaining > 0
            ? `Teste gratuito - ${trialDaysRemaining} ${
                trialDaysRemaining === 1 ? 'dia restante' : 'dias restantes'
              }`
            : 'Teste gratuito em andamento',
        description:
          'Aproveite o período de teste de 7 dias. Após esse prazo, a cobrança é feita automaticamente se não houver cancelamento.',
      };
    }

    if (isActive) {
      return {
        icon: ShieldKeyIcon,
        iconColor: 'text-emerald-500',
        bgColor: 'bg-emerald-50 dark:bg-emerald-900/30',
        title: 'Assinatura ativa',
        description:
          'Sua assinatura está ativa e você continua com acesso total aos conteúdos da plataforma.',
      };
    }

    if (isPastDue || isUnpaid) {
      return {
        icon: Time02Icon,
        iconColor: 'text-orange-500',
        bgColor: 'bg-orange-50 dark:bg-orange-900/30',
        title: isPastDue ? 'Pagamento em atraso' : 'Pagamento pendente',
        description:
          'Atualize o método de pagamento para evitar a suspensão do acesso.',
      };
    }

    if (isCanceled) {
      const stillValid =
        currentPeriodEndDate && currentPeriodEndDate.getTime() > Date.now();

      return {
        icon: CancelCircleIcon,
        iconColor: 'text-red-600 dark:text-red-300',
        bgColor: 'bg-red-50 dark:bg-red-900/40',
        title: 'Assinatura cancelada',
        description: stillValid
          ? 'Você cancelou a assinatura, mas ainda poderá usar a plataforma até o fim do ciclo atual.'
          : 'Ative novamente sua assinatura para recuperar o acesso completo aos conteúdos.',
      };
    }

    return {
      icon: Alert02Icon,
      iconColor: 'text-blue-600 dark:text-blue-300',
      bgColor: 'bg-blue-50 dark:bg-blue-900/40',
      title: 'Ative sua assinatura',
      description:
        'Informe um cartão válido para iniciar o teste gratuito de 7 dias. A cobrança só acontece após esse período se você mantiver a assinatura.',
    };
  })();

  return (
    <div className='mx-auto flex w-full max-w-4xl flex-col gap-6'>
      <Card className='shadow-lg'>
        <CardHeader className='flex flex-col gap-4 md:flex-row md:items-start md:justify-between'>
          <div className='flex items-start gap-4'>
            <div
              className={`flex w-12 h-12 items-center justify-center rounded-full shrink-0 ${statusCard.bgColor}`}
            >
              <statusCard.icon className={`w-6 h-6 ${statusCard.iconColor}`} />
            </div>
            <div>
              <CardTitle className='text-xl font-bold'>
                {statusCard.title}
              </CardTitle>
              <CardDescription>
                {status?.message ?? statusCard.description}
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className='space-y-6'>
          {shouldDisplayCurrentPeriod && (
            <div className='flex flex-col gap-3 rounded-lg border border-border/60 bg-muted/60 p-4 md:flex-row md:items-center md:justify-between'>
              <div className='flex items-center gap-3'>
                <Calendar03Icon className='size-5 text-muted-foreground' />
                <div>
                  <p className='text-sm font-medium text-muted-foreground'>
                    Período atual
                  </p>
                  <p className='text-xs text-muted-foreground/80'>
                    {currentPeriodStart ?? '--'} até {currentPeriodEnd ?? '--'}
                  </p>
                </div>
              </div>
              {trialing && trialDaysRemaining > 0 && (
                <div className='rounded-full bg-blue-100 px-4 py-1 text-xs font-medium text-blue-700 dark:bg-blue-900/40 dark:text-blue-200'>
                  {trialDaysRemaining}{' '}
                  {trialDaysRemaining === 1
                    ? 'dia de teste restante'
                    : 'dias de teste restantes'}
                </div>
              )}
            </div>
          )}

          {isInactive && (
            <Alert className='border-primary/30 bg-primary/5 text-primary'>
              <InfoIcon className='size-5' />
              <AlertTitle>Teste gratuito com cartão</AlertTitle>
              <AlertDescription>
                Para liberar o teste gratuito de 7 dias é necessário informar um
                cartão válido. A primeira cobrança só acontece após esse
                período.
              </AlertDescription>
            </Alert>
          )}

          {(isPastDue || isUnpaid) && (
            <Alert variant='destructive'>
              <DollarCircleIcon className='size-5' />
              <AlertTitle>Pagamento não confirmado</AlertTitle>
              <AlertDescription>
                Caso o pagamento não seja regularizado, seu acesso será
                bloqueado ao fim do ciclo atual.
              </AlertDescription>
            </Alert>
          )}

          <div className='flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-start'>
            {canStartCheckout && (
              <Button
                onClick={() => createCheckout()}
                disabled={isCreatingCheckout}
                className='w-full'
                size='lg'
              >
                <span className='flex items-center justify-center gap-2'>
                  <CreditCardIcon className='w-4 h-4' />
                  {isCreatingCheckout
                    ? 'Redirecionando...'
                    : 'Ativar assinatura'}
                </span>
              </Button>
            )}

            {status?.renewalUrl && !canStartCheckout && (
              <Button
                variant='outline'
                size='lg'
                className='w-full'
                onClick={() => {
                  window.location.href = status.renewalUrl!;
                }}
              >
                <span className='flex items-center justify-center gap-2'>
                  <Settings02Icon className='size-4' />
                  Gerenciar cobranças
                </span>
              </Button>
            )}

            {!canStartCheckout && (trialing || isActive) && (
              <ConfirmationDialog
                icon='danger'
                title={
                  trialing ? 'Cancelar teste gratuito' : 'Cancelar assinatura'
                }
                body={
                  trialing
                    ? 'Ao cancelar o teste gratuito você terá acesso apenas até o fim dos 7 dias.'
                    : 'Ao cancelar agora, o acesso permanece disponível apenas até o fim do ciclo já pago.'
                }
                confirmButton={
                  <Button
                    variant='destructive'
                    size='default'
                    className='w-full gap-2 sm:w-auto flex items-center justify-center'
                    disabled={isCanceling}
                    onClick={() => cancelSubscription()}
                  >
                    {isCanceling ? 'Cancelando...' : 'Confirmar cancelamento'}
                  </Button>
                }
                triggerButton={
                  <Button
                    variant='outline'
                    size='lg'
                    className='w-full'
                    disabled={isCanceling}
                  >
                    <span className='flex items-center justify-center gap-2'>
                      <CancelCircleIcon className='w-4 h-4' />
                      {isCanceling
                        ? 'Cancelando...'
                        : trialing
                        ? 'Cancelar teste'
                        : 'Cancelar assinatura'}
                    </span>
                  </Button>
                }
                isDone={false}
              />
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
