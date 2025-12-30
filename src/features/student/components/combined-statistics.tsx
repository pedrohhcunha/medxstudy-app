import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart3, MessageSquare, FileText } from 'lucide-react';

export function CombinedStatistics() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className='text-lg font-semibold flex items-center gap-2'>
          <BarChart3 className='h-5 w-5' />
          Estatísticas
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className='grid grid-cols-2 gap-6'>
          <div className='flex items-center gap-4'>
            <div className='p-4 rounded-xl bg-primary/10'>
              <MessageSquare className='h-8 w-8 text-primary' />
            </div>
            <div className='flex-1'>
              <p className='text-sm text-muted-foreground'>Total de Chats</p>
              <p className='text-3xl font-bold mt-1'>142</p>
              <p className='text-xs text-muted-foreground mt-1'>
                Últimos 30 dias
              </p>
            </div>
          </div>
          <div className='flex items-center gap-4'>
            <div className='p-4 rounded-xl bg-success/10'>
              <FileText className='h-8 w-8 text-success' />
            </div>
            <div className='flex-1'>
              <p className='text-sm text-muted-foreground'>Notas Criadas</p>
              <p className='text-3xl font-bold mt-1'>87</p>
              <p className='text-xs text-muted-foreground mt-1'>Este mês</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
