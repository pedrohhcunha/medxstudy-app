'use client';

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from 'recharts';
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import type { UsersOverTime } from '../api/get-dashboard-stats';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { ArrowUpDoubleIcon } from 'hugeicons-react';

interface UsersGrowthChartProps {
  data: UsersOverTime[];
  isLoading?: boolean;
}

const chartConfig = {
  users: {
    label: 'Total de Usuários',
    color: 'hsl(217, 91%, 80%)',
  },
  activeUsers: {
    label: 'Usuários Ativos',
    color: 'hsl(217, 91%, 60%)',
  },
} satisfies ChartConfig;

export function UsersGrowthChart({ data, isLoading }: UsersGrowthChartProps) {
  if (isLoading) {
    return (
      <Card className='animate-pulse'>
        <CardHeader>
          <div className='h-5 w-48 bg-muted rounded mb-2' />
          <div className='h-4 w-64 bg-muted rounded' />
        </CardHeader>
        <CardContent>
          <div className='h-80 bg-muted rounded' />
        </CardContent>
      </Card>
    );
  }

  const chartData = data.map((item) => ({
    ...item,
    date: format(new Date(item.date), 'dd/MM', { locale: ptBR }),
  }));

  const totalGrowth =
    ((data[data.length - 1]?.users - data[0]?.users) / data[0]?.users) * 100 ||
    0;

  return (
    <Card className='border-none bg-linear-to-br from-card/80 to-card/40 backdrop-blur-sm'>
      <CardHeader>
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-3'>
            <div className='h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center'>
              <ArrowUpDoubleIcon className='h-5 w-5 text-primary' />
            </div>
            <div>
              <CardTitle>Crescimento de Usuários</CardTitle>
              <CardDescription className='mt-1'>
                Últimos 30 dias
              </CardDescription>
            </div>
          </div>
          <div className='text-right'>
            <div className='text-2xl font-bold text-primary'>
              +{totalGrowth.toFixed(1)}%
            </div>
            <p className='text-xs text-muted-foreground'>crescimento</p>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className='h-[345px] w-full'>
          <ResponsiveContainer width='100%' height='100%'>
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id='colorUsers' x1='0' y1='0' x2='0' y2='1'>
                  <stop
                    offset='5%'
                    stopColor='hsl(217, 90%, 80%)'
                    stopOpacity={0.5}
                  />
                  <stop
                    offset='95%'
                    stopColor='hsl(217, 91%, 80%)'
                    stopOpacity={0}
                  />
                </linearGradient>
                <linearGradient id='colorActive' x1='0' y1='0' x2='0' y2='1'>
                  <stop
                    offset='5%'
                    stopColor='hsl(217, 90%, 60%)'
                    stopOpacity={0.8}
                  />
                  <stop
                    offset='95%'
                    stopColor='hsl(217, 91%, 60%)'
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray='3 3'
                className='stroke-muted'
                vertical={false}
              />
              <XAxis
                dataKey='date'
                tick={{ fontSize: 12 }}
                tickLine={false}
                axisLine={false}
                className='text-muted-foreground'
              />
              <YAxis
                tick={{ fontSize: 12 }}
                tickLine={false}
                axisLine={false}
                className='text-muted-foreground'
              />
              <ChartTooltip
                cursor={false}
                content={
                  <ChartTooltipContent
                    indicator='dot'
                    className='min-w-[12rem]'
                    labelFormatter={(value) => {
                      return value as string;
                    }}
                  />
                }
              />
              <Area
                type='monotone'
                dataKey='users'
                stroke='hsl(217, 91%, 80%)'
                strokeWidth={1.5}
                fill='url(#colorUsers)'
                name='users'
              />
              <Area
                type='monotone'
                dataKey='activeUsers'
                stroke='hsl(217, 91%, 60%)'
                strokeWidth={1.5}
                fill='url(#colorActive)'
                name='activeUsers'
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
