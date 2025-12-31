import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Spinner } from '@/components/ui/spinner';
import { useFaqs } from '@/features/faqs/api/get-faqs';
import { InformationCircleIcon } from 'hugeicons-react';

export const FaqsSection = () => {
  const faqsQuery = useFaqs({
    page: 1,
  });

  if (faqsQuery.isLoading) {
    return (
      <div className='flex h-48 w-full items-center justify-center'>
        <Spinner size='lg' />
      </div>
    );
  }

  if (faqsQuery.isError) {
    return (
      <div className='flex h-48 w-full items-center justify-center rounded-lg bg-muted/50 p-8'>
        <div className='text-center'>
          <InformationCircleIcon className='h-12 w-12 text-muted-foreground mx-auto mb-3' />
          <p className='text-sm text-muted-foreground'>
            Erro ao carregar as perguntas frequentes.
          </p>
        </div>
      </div>
    );
  }

  const faqs = faqsQuery.data?.data || [];

  if (faqs.length === 0) {
    return (
      <div className='flex h-48 w-full items-center justify-center rounded-lg bg-muted/50 p-8'>
        <div className='text-center'>
          <InformationCircleIcon className='h-12 w-12 text-muted-foreground mx-auto mb-3' />
          <p className='text-sm text-muted-foreground'>
            Nenhuma pergunta frequente disponível no momento.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className='space-y-4'>
      <div className='flex items-center justify-between'>
        <p className='text-sm text-muted-foreground'>
          Encontre respostas rápidas para as dúvidas mais comuns
        </p>
        <Badge variant='secondary' className='text-xs'>
          {faqs.length} {faqs.length === 1 ? 'pergunta' : 'perguntas'}
        </Badge>
      </div>
      <Accordion type='single' collapsible className='w-full'>
        {faqs.map((faq, index) => (
          <AccordionItem key={faq._id} value={faq._id}>
            <AccordionTrigger className='text-left hover:no-underline'>
              <div className='flex items-start gap-3 text-left'>
                <Badge
                  variant='secondary'
                  className='mt-0.5 shrink-0 h-6 w-6 flex items-center justify-center p-0'
                >
                  {index + 1}
                </Badge>
                <span>{faq.question}</span>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <div className='pl-9 pt-2'>
                <p className='text-muted-foreground whitespace-pre-wrap leading-relaxed'>
                  {faq.answer}
                </p>
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
};
