'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Cell,
} from 'recharts';
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import type { ChatModeStats } from '../api/get-dashboard-stats';
import { AiBrain05Icon } from 'hugeicons-react';

interface ChatModeChartProps {
  data: ChatModeStats[];
  isLoading?: boolean;
}

const COLORS: Record<string, string> = {
  SIM: '#4facfe',
  TEST: '#1b64d3',
  THINK: '#0d4a9f',
};

const MODE_LABELS: Record<string, string> = {
  SIM: 'Simulados',
  TEST: 'Provas',
  THINK: 'Pensamento',
};

const chartConfig = {
  count: {
    label: 'Interações',
  },
  SIM: {
    label: 'Simulados',
    color: COLORS.SIM,
  },
  TEST: {
    label: 'Provas',
    color: COLORS.TEST,
  },
  THINK: {
    label: 'Pensamento',
    color: COLORS.THINK,
  },
} satisfies ChartConfig;

export function ChatModeChart({ data, isLoading }: ChatModeChartProps) {
  if (isLoading) {
    return (
      <Card className='animate-pulse'>
        <CardHeader>
          <div className='h-5 w-48 bg-muted rounded' />
        </CardHeader>
        <CardContent>
          <div className='h-80 bg-muted rounded' />
        </CardContent>
      </Card>
    );
  }

  const chartData = data.map((item) => ({
    ...item,
    label: MODE_LABELS[item.mode],
  }));

  const total = data.reduce((sum, item) => sum + item.count, 0);

  return (
    <Card className='border-none bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-sm'>
      <CardHeader>
        <div className='flex items-center gap-3'>
          <div className='h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center'>
            <AiBrain05Icon className='h-5 w-5 text-primary' />
          </div>
          <div>
            <CardTitle>Interações por Modo de Chat</CardTitle>
            <p className='text-sm text-muted-foreground mt-1'>
              {total.toLocaleString()} interações totais
            </p>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className='h-[300px] w-full'>
          <ResponsiveContainer width='100%' height='100%'>
            <BarChart data={chartData} barCategoryGap={20}>
              <XAxis
                dataKey='label'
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
                    nameKey='mode'
                    hideLabel
                    hideIndicator
                  />
                }
              />
              <Bar dataKey='count' radius={[8, 8, 0, 0]}>
                {chartData.map((entry) => (
                  <Cell key={entry.mode} fill={COLORS[entry.mode]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>

        <div className='grid grid-cols-3 gap-4 mt-6'>
          {data.map((item) => (
            <div key={item.mode} className='p-4 rounded-lg border bg-card/50'>
              <div className='flex items-center gap-2 mb-2'>
                <div
                  className='h-3 w-3 rounded-full'
                  style={{ backgroundColor: COLORS[item.mode] }}
                />
                <span className='text-xs font-medium text-muted-foreground'>
                  {MODE_LABELS[item.mode]}
                </span>
              </div>
              <div className='text-2xl font-bold'>
                {item.count.toLocaleString()}
              </div>
              <p className='text-xs text-muted-foreground mt-1'>
                {item.percentage.toFixed(1)}% do total
              </p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
