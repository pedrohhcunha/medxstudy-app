import { ContentLayout } from '@/components/layouts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Spinner } from '@/components/ui/spinner';
import { FaqsSection, SupportForm } from '@/features/support';
import { useUser } from '@/lib/auth';
import {
  CustomerSupportIcon,
  Mail01Icon,
  InformationCircleIcon,
  CancelCircleIcon,
  Search01Icon,
} from 'hugeicons-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useFaqSearch } from '@/features/faqs';
import { useFaqs } from '@/features/faqs/api/get-faqs';

const StudentSupportRoute = () => {
  const { isLoading, data: user } = useUser();
  const { search, setSearch } = useFaqSearch();

  const faqsQuery = useFaqs({
    page: 1,
    search,
  });

  const handleClearSearch = () => {
    setSearch('');
  };

  if (isLoading) {
    return (
      <div className='flex min-h-[320px] items-center justify-center'>
        <Spinner size='lg' />
      </div>
    );
  }

  const firstName = user?.fullName?.split(' ')[0] || 'Estudante';
  const faqs = faqsQuery.data?.data || [];
  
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
              <div className='flex items-center justify-between'>
                <CardDescription>
                  Encontre respostas rápidas para as dúvidas mais comuns
                </CardDescription>
                <Badge variant='secondary' className='text-xs'>
                  {faqs.length} {faqs.length === 1 ? 'pergunta' : 'perguntas'}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className='space-y-4'>
              <div className='relative'>
                <Search01Icon className='absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground' />
                <Input
                  type='text'
                  placeholder='Buscar perguntas ou respostas...'
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className='pl-9 pr-9'
                />
                {search && (
                  <Button
                    variant='ghost'
                    size='icon-xs'
                    onClick={handleClearSearch}
                    className='absolute right-1 top-1/2 -translate-y-1/2'
                  >
                    <CancelCircleIcon className='size-4' />
                  </Button>
                )}
              </div>
              <FaqsSection />
            </CardContent>
          </Card>
        </div>
      </div>
    </ContentLayout>
  );
};

export default StudentSupportRoute;
