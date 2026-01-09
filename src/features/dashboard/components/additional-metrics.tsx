'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import type {
  RevenueByPlan,
  EngagementMetrics,
} from '../api/get-dashboard-stats';
import {
  DollarCircleIcon,
  UserCheck01Icon,
  TimeQuarterPassIcon,
  Mouse01Icon,
} from 'hugeicons-react';

interface AdditionalMetricsProps {
  revenueByPlan: RevenueByPlan[];
  engagement: EngagementMetrics;
  isLoading?: boolean;
}

export function AdditionalMetrics({
  revenueByPlan,
  engagement,
  isLoading,
}: AdditionalMetricsProps) {
  if (isLoading) {
    return (
      <div className='grid grid-cols-1 lg:grid-cols-2 gap-4'>
        {[1, 2].map((i) => (
          <Card key={i} className='animate-pulse'>
            <CardHeader>
              <div className='h-5 w-32 bg-muted rounded' />
            </CardHeader>
            <CardContent>
              <div className='h-40 bg-muted rounded' />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  const totalRevenue = revenueByPlan.reduce(
    (sum, plan) => sum + plan.revenue,
    0,
  );

  return (
    <div className='grid grid-cols-1 lg:grid-cols-2 gap-4'>
      {/* Receita por Plano */}
      <Card className='border-none bg-linear-to-br from-card/80 to-card/40 backdrop-blur-sm'>
        <CardHeader>
          <div className='flex items-center gap-3'>
            <div className='h-10 w-10 rounded-xl bg-emerald-500/10 flex items-center justify-center'>
              <DollarCircleIcon className='h-5 w-5 text-emerald-600 dark:text-emerald-500' />
            </div>
            <div>
              <CardTitle className='text-base'>Receita por Plano</CardTitle>
              <p className='text-sm text-muted-foreground mt-1'>
                R$ {(totalRevenue / 1000).toFixed(1)}k total
              </p>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className='space-y-4'>
            {revenueByPlan.map((plan) => (
              <div key={plan.planType} className='space-y-2'>
                <div className='flex items-center justify-between text-sm'>
                  <div className='flex items-center gap-2'>
                    <span className='font-medium'>{plan.planType}</span>
                    <span className='text-xs text-muted-foreground'>
                      ({plan.subscribers} assinantes)
                    </span>
                  </div>
                  <span className='font-bold text-primary'>
                    R$ {(plan.revenue / 1000).toFixed(1)}k
                  </span>
                </div>
                <Progress value={plan.percentage} className='h-2' />
                <p className='text-xs text-muted-foreground'>
                  {plan.percentage.toFixed(1)}% da receita total
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Métricas de Engajamento */}
      <Card className='border-none bg-linear-to-br from-card/80 to-card/40 backdrop-blur-sm'>
        <CardHeader>
          <div className='flex items-center gap-3'>
            <div className='h-10 w-10 rounded-xl bg-blue-500/10 flex items-center justify-center'>
              <UserCheck01Icon className='h-5 w-5 text-blue-600 dark:text-blue-500' />
            </div>
            <CardTitle className='text-base'>Métricas de Engajamento</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className='space-y-4'>
            <div className='grid grid-cols-3 gap-4'>
              <div className='text-center p-3 rounded-lg bg-muted/30'>
                <div className='text-2xl font-bold text-primary'>
                  {engagement.dailyActiveUsers}
                </div>
                <p className='text-xs text-muted-foreground mt-1'>DAU</p>
              </div>
              <div className='text-center p-3 rounded-lg bg-muted/30'>
                <div className='text-2xl font-bold text-primary'>
                  {engagement.weeklyActiveUsers}
                </div>
                <p className='text-xs text-muted-foreground mt-1'>WAU</p>
              </div>
              <div className='text-center p-3 rounded-lg bg-muted/30'>
                <div className='text-2xl font-bold text-primary'>
                  {engagement.monthlyActiveUsers}
                </div>
                <p className='text-xs text-muted-foreground mt-1'>MAU</p>
              </div>
            </div>

            <div className='grid grid-cols-2 gap-4 pt-4 border-t'>
              <div className='flex items-start gap-3'>
                <div className='h-10 w-10 rounded-lg bg-purple-500/10 flex items-center justify-center shrink-0'>
                  <TimeQuarterPassIcon className='h-5 w-5 text-purple-600 dark:text-purple-500' />
                </div>
                <div>
                  <div className='text-xl font-bold'>
                    {engagement.averageSessionDuration.toFixed(1)}min
                  </div>
                  <p className='text-xs text-muted-foreground'>Duração média</p>
                </div>
              </div>

              <div className='flex items-start gap-3'>
                <div className='h-10 w-10 rounded-lg bg-orange-500/10 flex items-center justify-center shrink-0'>
                  <Mouse01Icon className='h-5 w-5 text-orange-600 dark:text-orange-500' />
                </div>
                <div>
                  <div className='text-xl font-bold'>
                    {engagement.averageActionsPerSession.toFixed(1)}
                  </div>
                  <p className='text-xs text-muted-foreground'>Ações/sessão</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
