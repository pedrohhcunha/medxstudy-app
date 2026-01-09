'use client';

import { Card, CardContent } from '@/components/ui/card';
import {
  DollarCircleIcon,
  UserMultiple02Icon,
  CreditCardIcon,
  ArrowUpDoubleIcon,
  ArrowDownDoubleIcon,
  UserRemove01Icon,
} from 'hugeicons-react';
import type { KeyMetrics } from '../api/get-dashboard-stats';

interface KeyMetricsCardsProps {
  data: KeyMetrics;
  isLoading?: boolean;
}

export function KeyMetricsCards({ data, isLoading }: KeyMetricsCardsProps) {
  if (isLoading) {
    return (
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'>
        {[1, 2, 3, 4].map((i) => (
          <Card key={i} className='animate-pulse'>
            <CardContent className='p-6'>
              <div className='h-4 w-20 bg-muted rounded mb-3' />
              <div className='h-8 w-32 bg-muted rounded mb-2' />
              <div className='h-3 w-24 bg-muted rounded' />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  const metrics = [
    {
      label: 'MRR',
      value: `R$ ${(data.mrr / 1000).toFixed(1)}k`,
      change: data.mrrGrowth,
      icon: DollarCircleIcon,
      color: 'text-emerald-600 dark:text-emerald-500',
      bgColor: 'bg-emerald-500/10',
      description: 'Receita Recorrente Mensal',
    },
    {
      label: 'Assinaturas Ativas',
      value: data.activeSubscriptions.toLocaleString(),
      change: data.subscriptionGrowth,
      icon: CreditCardIcon,
      color: 'text-blue-600 dark:text-blue-500',
      bgColor: 'bg-blue-500/10',
      description: 'Planos ativos',
    },
    {
      label: 'Total de Usuários',
      value: data.totalUsers.toLocaleString(),
      change: data.userGrowth,
      icon: UserMultiple02Icon,
      color: 'text-purple-600 dark:text-purple-500',
      bgColor: 'bg-purple-500/10',
      description: 'Usuários cadastrados',
    },
    {
      label: 'Churn Rate',
      value: `${data.churnRate.toFixed(1)}%`,
      change: -data.churnRate,
      icon: UserRemove01Icon,
      color: 'text-orange-600 dark:text-orange-500',
      bgColor: 'bg-orange-500/10',
      description: 'Taxa de cancelamento',
      inverse: true,
    },
  ];

  return (
    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'>
      {metrics.map((metric) => {
        const Icon = metric.icon;
        const isPositive = metric.inverse
          ? metric.change < 0
          : metric.change > 0;
        const ChangeIcon = isPositive ? ArrowUpDoubleIcon : ArrowDownDoubleIcon;

        return (
          <Card
            key={metric.label}
            className='relative overflow-hidden group hover:shadow-lg transition-all duration-300 border-none bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-sm'
          >
            <div className='absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300' />
            <CardContent className='p-6 relative'>
              <div className='flex items-center justify-between mb-4'>
                <span className='text-sm font-medium text-muted-foreground'>
                  {metric.label}
                </span>
                <div
                  className={`h-10 w-10 rounded-xl ${metric.bgColor} flex items-center justify-center`}
                >
                  <Icon className={`h-5 w-5 ${metric.color}`} />
                </div>
              </div>

              <div className='space-y-2'>
                <div className='text-3xl font-bold tracking-tight'>
                  {metric.value}
                </div>

                <div className='flex items-center gap-2'>
                  <div
                    className={`flex items-center gap-1 text-xs font-medium ${
                      isPositive
                        ? 'text-emerald-600 dark:text-emerald-500'
                        : 'text-red-600 dark:text-red-500'
                    }`}
                  >
                    <ChangeIcon className='h-3 w-3' />
                    {Math.abs(metric.change).toFixed(1)}%
                  </div>
                  <span className='text-xs text-muted-foreground'>
                    {metric.description}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
