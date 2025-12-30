import { useUser } from '@/lib/auth';

export function WelcomeGreeting() {
  const { data: user } = useUser();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Bom dia';
    if (hour < 18) return 'Boa tarde';
    return 'Boa noite';
  };

  const firstName = user?.name?.split(' ')[0] || 'Estudante';

  return (
    <div className='mb-6'>
      <h1 className='text-3xl font-bold tracking-tight'>
        {getGreeting()}, {firstName}!
      </h1>
      <p className='text-muted-foreground mt-1'>
        Continue sua jornada de aprendizado
      </p>
    </div>
  );
}
