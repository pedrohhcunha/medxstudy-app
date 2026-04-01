import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { useFaqs } from '@/features/faqs/api/get-faqs';
import { useAISidebarStore } from '@/features/chats/stores/ai-sidebar-store';
import { BubbleChatSpark01Icon, InformationCircleIcon } from 'hugeicons-react';
import { useSearchParams } from 'react-router';

export const FaqsSection = ({ limit = 100 }: { limit?: number }) => {
  const [searchParams] = useSearchParams();
  const search = searchParams.get('search') || undefined;
  const { openWithPrompt } = useAISidebarStore();

  const faqsQuery = useFaqs({
    page: 1,
    limit,
    search,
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
    if (search) {
      return (
        <div className='flex flex-col items-center justify-center h-48 gap-3 rounded-lg bg-muted/50 p-8 text-center'>
          <InformationCircleIcon className='h-8 w-8 text-muted-foreground' />
          <p className='text-sm text-muted-foreground'>
            Nenhuma resposta encontrada para{' '}
            <span className='font-medium text-foreground'>
              &ldquo;{search}&rdquo;
            </span>
            .
          </p>
          <Button
            size='sm'
            variant='outline'
            leftIcon={<BubbleChatSpark01Icon className='size-4' />}
            onClick={() => openWithPrompt(`Tenho uma dúvida: ${search}`)}
          >
            Perguntar ao DNX
          </Button>
        </div>
      );
    }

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
    <Accordion type='multiple' className='w-full space-y-1'>
      {faqs.map((faq) => (
        <AccordionItem
          key={faq._id}
          value={faq._id}
          className='border border-border/50 rounded-lg px-4 data-[state=open]:border-primary/30'
        >
          <AccordionTrigger className='text-left hover:no-underline py-3.5 text-sm font-medium'>
            {faq.question}
          </AccordionTrigger>
          <AccordionContent>
            <p className='text-sm text-muted-foreground whitespace-pre-wrap leading-relaxed pb-2'>
              {faq.answer}
            </p>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
};
