import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label, Pie, PieChart } from 'recharts';
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { BrainIcon } from 'hugeicons-react';
import { useStudentDashboard } from '../api/get-student-dashboard';
import { Skeleton } from '@/components/ui/skeleton';

const chartConfig = {
  usage: {
    label: 'Uso',
  },
  THINK: {
    label: 'THINK',
    color: '#4facfe',
  },
  TEST: {
    label: 'TEST',
    color: '#61e786',
  },
  SIM: {
    label: 'SIM',
    color: '#f9dc5c',
  },
} satisfies ChartConfig;

const modeColorMap = {
  THINK: chartConfig.THINK.color,
  TEST: chartConfig.TEST.color,
  SIM: chartConfig.SIM.color,
};

export function ChatModeChart() {
  const { data, isLoading } = useStudentDashboard();

  const chatModeUsage = data?.data?.chatModeUsage || [];

  const chartData = chatModeUsage.map((item) => ({
    mode: item.mode,
    usage: item.count,
    fill: modeColorMap[item.mode],
  }));

  const totalUsage = chartData.reduce((acc, curr) => acc + curr.usage, 0);

  if (isLoading) {
    return (
      <Card className='h-full flex flex-col'>
        <CardHeader className='flex-shrink-0 pb-4'>
          <CardTitle className='text-lg font-semibold flex items-center gap-2'>
            <BrainIcon className='h-5 w-5' />
            Modos de Chat
          </CardTitle>
        </CardHeader>
        <CardContent className='flex-1 flex items-center justify-center'>
          <Skeleton className='h-16 w-16 rounded-xl' />
        </CardContent>
      </Card>
    );
  }

  if (chartData.length === 0) {
    return (
      <Card className='h-full flex flex-col'>
        <CardHeader className='flex-shrink-0 pb-4'>
          <CardTitle className='text-lg font-semibold flex items-center gap-2'>
            <BrainIcon className='h-5 w-5' />
            Modos de Chat
          </CardTitle>
        </CardHeader>
        <CardContent className='flex-1 flex items-center justify-center text-muted-foreground'>
          Nenhum chat criado ainda
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className='h-full flex flex-col'>
      <CardHeader className='flex-shrink-0 pb-4'>
        <CardTitle className='text-lg font-semibold flex items-center gap-2'>
          <BrainIcon className='h-5 w-5' />
          Modos de Chat
        </CardTitle>
      </CardHeader>
      <CardContent className='flex-1 flex flex-col justify-center pb-6'>
        <ChartContainer
          config={chartConfig}
          className='mx-auto aspect-square max-h-[220px] w-full'
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={chartData}
              dataKey='usage'
              nameKey='mode'
              innerRadius={60}
              strokeWidth={5}
            >
              <Label
                content={({ viewBox }) => {
                  if (viewBox && 'cx' in viewBox && 'cy' in viewBox) {
                    return (
                      <text
                        x={viewBox.cx}
                        y={viewBox.cy}
                        textAnchor='middle'
                        dominantBaseline='middle'
                      >
                        <tspan
                          x={viewBox.cx}
                          y={viewBox.cy}
                          className='fill-foreground text-3xl font-bold'
                        >
                          {totalUsage}
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) + 24}
                          className='fill-muted-foreground'
                        >
                          Sessões
                        </tspan>
                      </text>
                    );
                  }
                }}
              />
            </Pie>
          </PieChart>
        </ChartContainer>
        <div className='mt-6 grid grid-cols-3 gap-3'>
          {chatModeUsage.map((item) => (
            <div
              key={item.mode}
              className='flex flex-col items-center p-3 rounded-lg bg-muted/50'
            >
              <div
                className='w-3 h-3 rounded-full mb-2'
                style={{ backgroundColor: modeColorMap[item.mode] }}
              />
              <span className='text-xs font-medium uppercase'>
                {chartConfig[item.mode].label}
              </span>
              <span className='text-sm font-bold'>{item.percentage.toFixed(0)}%</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}