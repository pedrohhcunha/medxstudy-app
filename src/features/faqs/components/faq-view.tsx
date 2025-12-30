import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Spinner } from '@/components/ui/spinner';
import { formatDate } from '@/lib/utils';
import { Calendar01Icon, HelpSquareIcon } from 'hugeicons-react';
import { useFaq } from '../api/get-faq';

export function FaqView({ faqId }: { faqId: string }) {
  const faqQuery = useFaq({ faqId });

  if (faqQuery.isLoading) {
    return (
      <div className='flex h-48 w-full items-center justify-center'>
        <Spinner size='lg' />
      </div>
    );
  }

  if (faqQuery.isError) {
    return (
      <div className='flex h-48 w-full items-center justify-center'>
        <p className='text-sm text-muted-foreground'>Erro ao carregar FAQ</p>
      </div>
    );
  }

  const faq = faqQuery.data;

  if (!faq)
    return (
      <div className='flex h-48 w-full items-center justify-center'>
        <p className='text-sm text-muted-foreground'>FAQ não encontrada</p>
      </div>
    );

  const { question, answer, createdAt, updatedAt } = faq;

  return (
    <div className='space-y-6'>
      <Card>
        <CardHeader className='pb-3'>
          <CardTitle className='flex items-center gap-2.5 text-lg'>
            <div className='w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0'>
              <HelpSquareIcon className='h-4 w-4 text-primary' />
            </div>
            Pergunta
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className='text-base leading-relaxed'>{question}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className='pb-3'>
          <CardTitle className='text-lg'>Resposta</CardTitle>
        </CardHeader>
        <CardContent>
          <div className='prose prose-sm max-w-none'>
            <p className='whitespace-pre-wrap text-base leading-relaxed text-muted-foreground'>
              {answer}
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className='pb-3'>
          <CardTitle className='flex items-center gap-2.5 text-lg'>
            <div className='w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0'>
              <Calendar01Icon className='h-4 w-4 text-primary' />
            </div>
            Informações
          </CardTitle>
        </CardHeader>
        <CardContent className='space-y-3'>
          <div className='flex items-center justify-between py-2'>
            <span className='text-sm text-muted-foreground'>Criado em</span>
            <span className='text-sm font-medium'>{formatDate(createdAt)}</span>
          </div>
          {updatedAt && (
            <div className='flex items-center justify-between py-2 border-t'>
              <span className='text-sm text-muted-foreground'>
                Atualizado em
              </span>
              <span className='text-sm font-medium'>
                {formatDate(updatedAt)}
              </span>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
