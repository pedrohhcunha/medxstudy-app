import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label, Pie, PieChart } from 'recharts';
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { BrainIcon } from 'hugeicons-react';

const chartConfig = {
  usage: {
    label: 'Uso',
  },
  think: {
    label: 'THINK',
    color: '#4facfe',
  },
  test: {
    label: 'TEST',
    color: '#61e786',
  },
  sim: {
    label: 'SIM',
    color: '#f9dc5c',
  },
} satisfies ChartConfig;

export function ChatModeChart() {
  // Dados mock de uso dos modos de chat
  const chartData = [
    { mode: 'think', usage: 58, fill: 'var(--color-think)' },
    { mode: 'test', usage: 28, fill: 'var(--color-test)' },
    { mode: 'sim', usage: 14, fill: 'var(--color-sim)' },
  ];

  const totalUsage = chartData.reduce((acc, curr) => acc + curr.usage, 0);

  return (
    <Card>
      <CardHeader>
        <CardTitle className='text-lg font-semibold flex items-center gap-2'>
          <BrainIcon className='h-5 w-5' />
          Modos de Chat
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={chartConfig}
          className='mx-auto aspect-square max-h-[250px]'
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
        <div className='mt-4 grid grid-cols-3 gap-2'>
          {chartData.map((item) => (
            <div
              key={item.mode}
              className='flex flex-col items-center p-2 rounded-lg bg-muted/50'
            >
              <div
                className='w-3 h-3 rounded-full mb-1'
                style={{ backgroundColor: item.fill }}
              />
              <span className='text-xs font-medium uppercase'>
                {chartConfig[item.mode as keyof typeof chartConfig].label}
              </span>
              <span className='text-sm font-bold'>{item.usage}%</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
