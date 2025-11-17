import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Spinner } from '@/components/ui/spinner';
import { useFaqs } from '@/features/faqs/api/get-faqs';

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
      <div className='flex h-48 w-full items-center justify-center'>
        <p className='text-sm text-muted-foreground'>
          Erro ao carregar as perguntas frequentes.
        </p>
      </div>
    );
  }

  const faqs = faqsQuery.data?.data || [];

  if (faqs.length === 0) {
    return (
      <div className='flex h-48 w-full items-center justify-center'>
        <p className='text-sm text-muted-foreground'>
          Nenhuma pergunta frequente disponível no momento.
        </p>
      </div>
    );
  }

  return (
    <div className='space-y-4'>
      <div className='-mt-2'>
        <h2 className='text-2xl font-bold mb-2'>Perguntas Frequentes</h2>
        <p className='text-muted-foreground'>
          Encontre respostas para as dúvidas mais comuns abaixo.
        </p>
      </div>
      <Accordion type='single' collapsible className='w-full'>
        {faqs.map((faq) => (
          <AccordionItem key={faq._id} value={faq._id}>
            <AccordionTrigger className='text-left'>
              {faq.question}
            </AccordionTrigger>
            <AccordionContent>
              <p className='text-muted-foreground whitespace-pre-wrap'>
                {faq.answer}
              </p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
};
