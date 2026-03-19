import * as React from 'react';
import { useLocation } from 'react-router';
import {
  BubbleChatSpark01Icon,
  LeftToRightListBulletIcon,
} from 'hugeicons-react';

import { Head } from '../seo';
import { SidebarTrigger } from '../ui/sidebar';
import { Button } from '../ui/button';
import { useAISidebarStore } from '@/features/chats/stores/ai-sidebar-store';
import { useSessionsPanelStore } from '@/features/chats/stores/sessions-panel-store';
import { AISidebar } from '@/features/chats/components/floating-chat';
import { cn } from '@/lib/utils';

const CHAT_ROUTE_PATTERN = /\/chat\/(default|think|test|sim)/;
const NOTES_ROUTE_PATTERN = /\/student\/[^/]+\/notes(?:\/|$)/;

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
  const { isOpen: isSessionsPanelOpen, open: openSessionsPanel } =
    useSessionsPanelStore();
  const hideAIButton = pathname.includes('chat/default');
  const isChatRoute = CHAT_ROUTE_PATTERN.test(pathname);
  const isNotesRoute = NOTES_ROUTE_PATTERN.test(pathname);
  const showSessionsPanelButton =
    (isChatRoute || isNotesRoute) && !isSessionsPanelOpen;

  return (
    <div className='flex flex-col h-full'>
      <Head title={typeof title === 'string' ? title : ''} />
      <header className='flex items-center justify-between p-4 pb-2 pt-1 border-b border-border/40 shrink-0'>
        <div className='flex items-center gap-1'>
          {showSessionsPanelButton && (
            <Button
              variant='ghost'
              size='icon'
              onClick={openSessionsPanel}
              title={isNotesRoute ? 'Abrir resumos' : 'Abrir conversas'}
              className='h-8 w-8 text-muted-foreground hover:text-foreground'
            >
              <LeftToRightListBulletIcon className='h-[1.1rem] w-[1.1rem]' />
            </Button>
          )}
          <SidebarTrigger />
          {!hideTitle && (
            <h1 className='text-lg font-semibold truncate'>{title}</h1>
          )}
        </div>
        <div className='flex gap-2 items-center'>
          {rightContent}
          {!hideAIButton && (
            <Button
              variant='ghost'
              size='icon'
              onClick={toggle}
              title='DNX AI (⌘J)'
              className={cn(
                'h-9 w-9 min-h-[40px] min-w-[40px] transition-all duration-200',
                isOpen
                  ? 'bg-primary/15 text-primary ring-1 ring-primary/40 shadow-[0_0_8px_0_hsl(var(--color-primary)/0.2)]'
                  : 'text-muted-foreground hover:text-foreground',
              )}
            >
              <BubbleChatSpark01Icon className='h-5 w-5' />
            </Button>
          )}
        </div>
      </header>

      <div className='flex flex-1 min-h-0 overflow-hidden'>
        <div className='flex-1 min-w-0 overflow-auto flex flex-col'>
          {children}
        </div>
        <AISidebar />
      </div>
    </div>
  );
};
