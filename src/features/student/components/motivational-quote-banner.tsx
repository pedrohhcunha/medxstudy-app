import { Card, CardContent } from '@/components/ui/card';
import { QuotesIcon } from 'hugeicons-react';
import { useUser } from '@/lib/auth';

export function MotivationalQuoteBanner() {
  const { data: user } = useUser();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Bom dia';
    if (hour < 18) return 'Boa tarde';
    return 'Boa noite';
  };

  const firstName = user?.fullName?.split(' ')[0] || 'Estudante';

  // Este componente será alimentado por dados dinâmicos do backend no futuro
  const quote = {
    text: 'Você está no caminho certo! Continue focado e seus objetivos estarão cada vez mais próximos.',
    author: 'Sistema MedX',
  };

  return (
    <Card className='bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-primary/20'>
      <CardContent className='p-6'>
        <div className='flex items-start gap-4'>
          <div className='p-3 rounded-full bg-primary/10'>
            <QuotesIcon className='h-6 w-6 text-primary' />
          </div>
          <div className='flex-1'>
            <h2 className='text-2xl font-bold mb-3'>
              {getGreeting()}, {firstName}!
            </h2>
            <p className='text-lg font-medium leading-relaxed'>{quote.text}</p>
            <p className='text-sm text-muted-foreground mt-2'>
              — {quote.author}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
