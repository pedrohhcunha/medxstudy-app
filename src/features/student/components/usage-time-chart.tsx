import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AnalyticsUpIcon } from 'hugeicons-react';
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';

const chartConfig = {
  hours: {
    label: 'Horas',
    color: '#4facfe',
  },
} satisfies ChartConfig;

export function UsageTimeChart() {
  // Gerar dados dos últimos 30 dias (mock data)
  const generateChartData = () => {
    const data = [];
    const today = new Date();

    for (let i = 29; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(today.getDate() - i);

      const day = date.getDate();
      const month = date.toLocaleString('pt-BR', { month: 'short' });

      // Gerar horas aleatórias entre 0 e 8 para simular uso
      const hours = Math.random() * 8;

      data.push({
        date: `${day} ${month}`,
        hours: Number(hours.toFixed(1)),
      });
    }

    return data;
  };

  const chartData = generateChartData();

  // Calcular estatísticas
  const totalHours = chartData.reduce((sum, day) => sum + day.hours, 0);
  const averageHours = (totalHours / chartData.length).toFixed(1);
  const maxHours = Math.max(...chartData.map((d) => d.hours)).toFixed(1);

  return (
    <Card>
      <CardHeader>
        <div className='flex items-center justify-between'>
          <CardTitle className='text-lg font-semibold flex items-center gap-2'>
            <AnalyticsUpIcon className='h-5 w-5' />
            Tempo de Uso da Plataforma
          </CardTitle>
          <div className='flex gap-4 text-sm'>
            <div className='text-right'>
              <p className='text-muted-foreground'>Média Diária</p>
              <p className='font-semibold'>{averageHours}h</p>
            </div>
            <div className='text-right'>
              <p className='text-muted-foreground'>Máximo</p>
              <p className='font-semibold'>{maxHours}h</p>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className='h-[300px] w-full'>
          <AreaChart
            data={chartData}
            margin={{
              left: 12,
              right: 12,
              top: 12,
              bottom: 12,
            }}
          >
            <defs>
              <linearGradient id='colorHours' x1='0' y1='0' x2='0' y2='1'>
                <stop
                  offset='5%'
                  stopColor='var(--color-hours)'
                  stopOpacity={0.3}
                />
                <stop
                  offset='95%'
                  stopColor='var(--color-hours)'
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray='3 3' vertical={false} />
            <XAxis
              dataKey='date'
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              interval='preserveStartEnd'
              tick={{ fontSize: 12 }}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tick={{ fontSize: 12 }}
              label={{
                value: 'Horas',
                angle: -90,
                position: 'insideLeft',
                style: { fontSize: 12 },
              }}
            />
            <ChartTooltip
              content={
                <ChartTooltipContent
                  indicator='line'
                  labelFormatter={(value) => `Data: ${value}`}
                  formatter={(value) => [`${value}h`, 'Tempo de uso']}
                />
              }
            />
            <Area
              type='monotone'
              dataKey='hours'
              stroke='var(--color-hours)'
              strokeWidth={2}
              fill='url(#colorHours)'
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
