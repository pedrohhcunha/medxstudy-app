import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Idea01Icon, Lamp01Icon, SparklesIcon } from 'hugeicons-react';
import { cn } from '@/lib/utils';

type InsightType = 'suggestion' | 'achievement' | 'reminder';

type Insight = {
  type: InsightType;
  message: string;
  detail?: string;
};

export function InsightsAndSuggestions() {
  const insights: Insight[] = [
    {
      type: 'suggestion',
      message: 'Você focou em Cardiologia esta semana',
      detail: 'Que tal revisar os conceitos de arritmias?',
    },
    {
      type: 'achievement',
      message: 'Ótimo progresso em Farmacologia!',
      detail: 'Você completou 5 sessões de estudo esta semana',
    },
    {
      type: 'reminder',
      message: 'Lembre-se de revisar suas resumos antigos',
      detail: 'A revisão espaçada melhora a retenção em até 80%',
    },
  ];

  const getInsightColor = (type: InsightType) => {
    switch (type) {
      case 'suggestion':
        return 'border-primary/50 bg-primary/5';
      case 'achievement':
        return 'border-success/50 bg-success/5';
      case 'reminder':
        return 'border-alert/50 bg-alert/5';
    }
  };

  const getInsightIcon = (type: InsightType) => {
    switch (type) {
      case 'suggestion':
        return <Idea01Icon className='h-5 w-5 text-primary' />;
      case 'achievement':
        return <SparklesIcon className='h-5 w-5 text-success' />;
      case 'reminder':
        return <Idea01Icon className='h-5 w-5 text-alert' />;
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className='text-lg font-semibold flex items-center gap-2'>
          <Lamp01Icon className='h-5 w-5' />
          Insights e Sugestões
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className='space-y-3'>
          {insights.map((insight, index) => (
            <div
              key={index}
              className={cn(
                'p-4 rounded-lg border',
                getInsightColor(insight.type),
              )}
            >
              <div className='flex items-start gap-3'>
                <div className='mt-0.5'>{getInsightIcon(insight.type)}</div>
                <div className='flex-1 min-w-0'>
                  <p className='text-sm font-medium'>{insight.message}</p>
                  {insight.detail && (
                    <p className='text-xs text-muted-foreground mt-1'>
                      {insight.detail}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
