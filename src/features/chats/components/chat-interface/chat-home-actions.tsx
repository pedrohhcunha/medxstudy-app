import type { ComponentType } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { cn } from '@/lib/utils';
import {
  Activity01Icon,
  ArrowRight01Icon,
  Brain02Icon,
  Calendar01Icon,
  HelpSquareIcon,
  NotebookIcon,
  SparklesIcon,
} from 'hugeicons-react';

type FeaturedAction = {
  id: string;
  title: string;
  description: string;
  icon: ComponentType<{ className?: string }>;
  accentClassName: string;
  onClick: () => void;
};

type UtilityAction = {
  id: string;
  title: string;
  description: string;
  icon: ComponentType<{ className?: string }>;
  onClick: () => void;
};

type ChatHomeActionsProps = {
  onCheckup: () => void;
  onPlanOfDay: () => void;
  onOpenNotes: () => void;
  onOpenSchedule: () => void;
  onOpenGenome: () => void;
  onOpenSupport: () => void;
  disabled?: boolean;
};

const ActionCard = ({
  title,
  description,
  icon: Icon,
  onClick,
  className,
  accentClassName,
  compact = false,
  disabled = false,
}: {
  title: string;
  description: string;
  icon: ComponentType<{ className?: string }>;
  onClick: () => void;
  className?: string;
  accentClassName?: string;
  compact?: boolean;
  disabled?: boolean;
}) => {
  return (
    <button
      type='button'
      onClick={onClick}
      disabled={disabled}
      className='w-full cursor-pointer text-left disabled:cursor-not-allowed disabled:opacity-60'
    >
      <Card
        className={cn(
          'h-full gap-0 border-border/60 bg-card py-0 shadow-none transition-[border-color,box-shadow] hover:border-primary/25 hover:shadow-sm',
          className,
        )}
      >
        <CardHeader
          className={cn('gap-3 px-4 py-4 sm:px-4', compact ? 'pb-4' : 'pb-4')}
        >
          <div className='flex items-start justify-between gap-3'>
            <div
              className={cn(
                'flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary',
                accentClassName,
              )}
            >
              <Icon className='size-4' />
            </div>
            <div className='pt-0.5 text-muted-foreground'>
              <ArrowRight01Icon className='size-3.5' />
            </div>
          </div>
          <div className='space-y-1'>
            <CardTitle className='text-sm font-semibold tracking-tight'>
              {title}
            </CardTitle>
            <CardDescription className='text-[11px] leading-4'>
              {description}
            </CardDescription>
          </div>
        </CardHeader>
        {!compact && (
          <CardContent className='px-4 pb-4 pt-0'>
            <span className='text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground'>
              Sugestão
            </span>
          </CardContent>
        )}
      </Card>
    </button>
  );
};

export const ChatHomeActions = ({
  onCheckup,
  onPlanOfDay,
  onOpenNotes,
  onOpenSchedule,
  onOpenGenome,
  onOpenSupport,
  disabled = false,
}: ChatHomeActionsProps) => {
  const featuredActions: FeaturedAction[] = [
    {
      id: 'checkup',
      title: 'Check-up',
      description:
        'Receba uma leitura objetiva da sua evolucao recente e do que revisar primeiro.',
      icon: Activity01Icon,
      accentClassName:
        'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
      onClick: onCheckup,
    },
    {
      id: 'plan-day',
      title: 'Plano do Dia',
      description:
        'Peca ao DNX um plano rapido com foco, tempo disponivel e prioridades do dia.',
      icon: SparklesIcon,
      accentClassName: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
      onClick: onPlanOfDay,
    },
  ];

  const utilityActions: UtilityAction[] = [
    {
      id: 'notes',
      title: 'Resumos',
      description: 'Abrir seus resumos e continuar de onde parou.',
      icon: NotebookIcon,
      onClick: onOpenNotes,
    },
    {
      id: 'schedule',
      title: 'Agenda',
      description: 'Ver compromissos e blocos de estudo do dia.',
      icon: Calendar01Icon,
      onClick: onOpenSchedule,
    },
    {
      id: 'genome',
      title: 'Genome',
      description: 'Visualizar memorias e padroes de aprendizado.',
      icon: Brain02Icon,
      onClick: onOpenGenome,
    },
    {
      id: 'support',
      title: 'Suporte',
      description: 'Abrir ajuda e falar com o suporte.',
      icon: HelpSquareIcon,
      onClick: onOpenSupport,
    },
  ];

  return (
    <div className='space-y-3'>
      <div className='grid gap-3 md:grid-cols-2'>
        {featuredActions.map((action) => (
          <ActionCard
            key={action.id}
            title={action.title}
            description={action.description}
            icon={action.icon}
            accentClassName={action.accentClassName}
            onClick={action.onClick}
            disabled={disabled}
          />
        ))}
      </div>

      <div className='grid gap-3 grid-cols-2 xl:grid-cols-4'>
        {utilityActions.map((action) => (
          <ActionCard
            key={action.id}
            title={action.title}
            description={action.description}
            icon={action.icon}
            onClick={action.onClick}
            compact
            disabled={disabled}
          />
        ))}
      </div>
    </div>
  );
};
