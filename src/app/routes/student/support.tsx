import { ContentLayout } from '@/components/layouts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Spinner } from '@/components/ui/spinner';
import { FaqsSection, SupportForm } from '@/features/support';
import { useUser } from '@/lib/auth';
import {
  CustomerSupportIcon,
  Mail01Icon,
  InformationCircleIcon,
} from 'hugeicons-react';

const StudentSupportRoute = () => {
  const { isLoading, data: user } = useUser();

  if (isLoading) {
    return (
      <div className='flex min-h-[320px] items-center justify-center'>
        <Spinner size='lg' />
      </div>
    );
  }

  const firstName = user?.fullName?.split(' ')[0] || 'Estudante';

  return (
    <ContentLayout title='Suporte'>
      <div className='space-y-6 p-4'>
        {/* Banner de Boas-vindas */}
        <Card className='bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-primary/20'>
          <CardContent className='p-6'>
            <div className='flex items-start gap-4'>
              <div className='p-3 rounded-full bg-primary/10'>
                <CustomerSupportIcon className='h-8 w-8 text-primary' />
              </div>
              <div className='flex-1'>
                <div className='flex items-center gap-3 mb-2'>
                  <h1 className='text-2xl font-bold'>Olá, {firstName}!</h1>
                  <Badge variant='secondary' className='text-xs'>
                    Estamos aqui para ajudar
                  </Badge>
                </div>
                <p className='text-muted-foreground leading-relaxed'>
                  Nossa equipe de suporte está pronta para responder suas
                  dúvidas e solicitações. Envie uma mensagem ou consulte as
                  perguntas frequentes abaixo.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
          {/* Formulário de Contato */}
          <Card>
            <CardHeader>
              <CardTitle className='text-lg font-semibold flex items-center gap-2'>
                <Mail01Icon className='h-5 w-5' />
                Enviar Mensagem
              </CardTitle>
            </CardHeader>
            <CardContent>
              <SupportForm />
            </CardContent>
          </Card>

          {/* FAQs */}
          <Card>
            <CardHeader>
              <CardTitle className='text-lg font-semibold flex items-center gap-2'>
                <InformationCircleIcon className='h-5 w-5' />
                Perguntas Frequentes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <FaqsSection />
            </CardContent>
          </Card>
        </div>
      </div>
    </ContentLayout>
  );
};

export default StudentSupportRoute;
