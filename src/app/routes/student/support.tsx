import { ContentLayout } from '@/components/layouts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Spinner } from '@/components/ui/spinner';
import { FaqsSection, SupportForm } from '@/features/support';
import { useUser } from '@/lib/auth';
import {
  Mail01Icon,
  CancelCircleIcon,
  Search01Icon,
  BubbleChatSpark01Icon,
} from 'hugeicons-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useFaqSearch } from '@/features/faqs';
import { useAISidebarStore } from '@/features/chats/stores/ai-sidebar-store';

const StudentSupportRoute = () => {
  const { isLoading } = useUser();
  const { search, setSearch } = useFaqSearch();
  const { openWithPrompt } = useAISidebarStore();

  if (isLoading) {
    return (
      <div className='flex min-h-80 items-center justify-center'>
        <Spinner size='lg' />
      </div>
    );
  }

  return (
    <ContentLayout title='Suporte'>
      <div className='flex flex-col gap-6 p-4'>
        {/* Área superior: formulário de chamado + card DNX */}
        <div className='grid grid-cols-1 lg:grid-cols-3 gap-4 items-start'>
          {/* Formulário de chamado — 2/3 */}
          <Card className='lg:col-span-2'>
            <CardHeader className='pb-3'>
              <CardTitle className='text-base font-semibold flex items-center gap-2'>
                <Mail01Icon className='h-4 w-4' />
                Abrir chamado
              </CardTitle>
              <p className='text-xs text-muted-foreground'>
                Não encontrou sua resposta? Preencha o formulário e nossa equipe
                responde em breve.
              </p>
            </CardHeader>
            <CardContent>
              <SupportForm />
            </CardContent>
          </Card>

          {/* Card DNX — 1/3 */}
          <Card className='border-primary/20 bg-primary/5'>
            <CardHeader className='pb-3'>
              <CardTitle className='text-base font-semibold flex items-center gap-2'>
                <BubbleChatSpark01Icon className='h-4 w-4 text-primary' />
                Tire dúvidas com o DNX
              </CardTitle>
            </CardHeader>
            <CardContent className='flex flex-col gap-3'>
              <p className='text-sm text-muted-foreground'>
                Nosso assistente de IA pode responder suas perguntas
                instantaneamente, sem precisar esperar.
              </p>
              <ul className='space-y-1.5 text-sm text-muted-foreground'>
                <li className='flex items-start gap-2'>
                  <span className='mt-0.5 size-1.5 rounded-full bg-primary shrink-0' />
                  Dúvidas sobre a plataforma
                </li>
                <li className='flex items-start gap-2'>
                  <span className='mt-0.5 size-1.5 rounded-full bg-primary shrink-0' />
                  Conteúdo dos seus resumos
                </li>
                <li className='flex items-start gap-2'>
                  <span className='mt-0.5 size-1.5 rounded-full bg-primary shrink-0' />
                  Organização de estudos
                </li>
              </ul>
              <Button
                className='w-full mt-1'
                leftIcon={<BubbleChatSpark01Icon className='size-4' />}
                onClick={() =>
                  openWithPrompt(
                    'Tenho uma dúvida sobre como usar a plataforma.',
                  )
                }
              >
                Perguntar ao DNX
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Área inferior: perguntas frequentes */}
        <div className='flex flex-col gap-3'>
          <div className='flex items-center justify-between'>
            <h2 className='text-sm font-semibold'>Perguntas frequentes</h2>
          </div>

          {/* Barra de busca */}
          <div className='relative'>
            <Search01Icon className='absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground' />
            <Input
              type='text'
              placeholder='Buscar nas perguntas frequentes...'
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className='pl-9 pr-9'
            />
            {search && (
              <Button
                variant='ghost'
                size='icon-xs'
                onClick={() => setSearch('')}
                className='absolute right-1 top-1/2 -translate-y-1/2'
              >
                <CancelCircleIcon className='size-4' />
              </Button>
            )}
          </div>

          <FaqsSection />
        </div>
      </div>
    </ContentLayout>
  );
};

export default StudentSupportRoute;
