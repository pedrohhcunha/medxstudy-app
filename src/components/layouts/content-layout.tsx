import * as React from 'react';
import { useLocation } from 'react-router';
import { BubbleChatSpark01Icon } from 'hugeicons-react';

import { Head } from '../seo';
import { SidebarTrigger } from '../ui/sidebar';
import { Button } from '../ui/button';
import { useAISidebarStore } from '@/features/chats/stores/ai-sidebar-store';
import { cn } from '@/lib/utils';

type ContentLayoutProps = {
  children: React.ReactNode;
  title: React.ReactNode;
  hideTitle?: boolean;
  rightContent?: React.ReactNode;
  headerTitle?: string;
};

export const ContentLayout = ({
  children,
  title,
  hideTitle,
  rightContent,
}: ContentLayoutProps) => {
  const { pathname } = useLocation();
  const { isOpen, toggle } = useAISidebarStore();
  const hideAIButton = pathname.includes('chat');

  return (
    <>
      <Head title={typeof title === 'string' ? title : ''} />
      <header className='flex items-center justify-between p-4 border-b border-border/40'>
        <div className='flex items-center gap-2'>
          <SidebarTrigger />
          {!hideTitle && (
            <h1 className='text-xl font-semibold truncate'>{title}</h1>
          )}
        </div>
        <div className='flex gap-2 items-center'>
          {rightContent}
          {!hideAIButton && (
            <Button
              variant='ghost'
              size='icon'
              onClick={toggle}
              title='DNX AI (Ctrl + J)'
              className={cn(
                'h-9 w-9 min-h-[40px] min-w-[40px]',
                isOpen && 'bg-primary/15 text-primary',
              )}
            >
              <BubbleChatSpark01Icon className='h-5 w-5' />
            </Button>
          )}
        </div>
      </header>
      <div className='mx-auto max-w-full h-full'>{children}</div>
    </>
  );
};
