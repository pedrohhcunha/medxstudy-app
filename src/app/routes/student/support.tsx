import { ContentLayout } from '@/components/layouts';
import { Card, CardContent } from '@/components/ui/card';
import { Spinner } from '@/components/ui/spinner';
import { FaqsSection, SupportForm } from '@/features/support';
import { useUser } from '@/lib/auth';
import { HelpSquareIcon } from 'hugeicons-react';

const StudentSupportRoute = () => {
  const { isLoading } = useUser();

  if (isLoading) {
    return (
      <div className='flex min-h-[320px] items-center justify-center'>
        <Spinner size='lg' />
      </div>
    );
  }

  return (
    <ContentLayout title='Suporte'>
      <div className='space-y-8'>
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
          <div className='space-y-4'>
            <div className='flex items-center gap-3'>
              <div className='w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0'>
                <HelpSquareIcon className='h-6 w-6 text-primary' />
              </div>
              <h1 className='text-3xl font-bold'>Precisa de Ajuda?</h1>
            </div>
            <div className='space-y-3 text-muted-foreground'>
              <p className='text-base leading-relaxed'>
                Estamos aqui para ajudar! Se você tiver alguma dúvida, problema
                ou sugestão, não hesite em entrar em contato conosco.
              </p>
              <p className='text-base leading-relaxed'>
                Envie sua mensagem através do formulário ao lado e nossa equipe
                de suporte responderá o mais breve possível.
              </p>
              <p className='text-base leading-relaxed'>
                Você também pode consultar as perguntas frequentes abaixo para
                encontrar respostas rápidas para as dúvidas mais comuns.
              </p>
            </div>
          </div>

          {/* Envio de mensagem */}
          <div>
            <Card>
              <CardContent className='pt-4'>
                <SupportForm />
              </CardContent>
            </Card>
          </div>
        </div>

        {/* FAQs */}
        <div className='mt-8'>
          <Card>
            <CardContent className='pt-4'>
              <FaqsSection />
            </CardContent>
          </Card>
        </div>
      </div>
    </ContentLayout>
  );
};

export default StudentSupportRoute;
