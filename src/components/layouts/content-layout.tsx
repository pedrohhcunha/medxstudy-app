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

const CHAT_ROUTE_PATTERN = /\/chat\/(default|think|test|sim)(?:\/|$)/;
const NOTES_ROUTE_PATTERN = /\/student\/[^/]+\/notes(?:\/|$)/;
const SCHEDULE_ROUTE_PATTERN = /\/student\/[^/]+\/schedule(?:\/|$)/;

function getModuleGradientColor(pathname: string): string | null {
  if (pathname.includes('/chat/think')) return 'rgb(192 132 252 / 0.4)';
  if (pathname.includes('/chat/test')) return 'rgb(251 191 36 / 0.4)';
  if (pathname.includes('/chat/sim')) return 'rgb(74 222 128 / 0.4)';
  if (pathname.includes('/chat/default')) return 'rgb(96 165 250 / 0.4)';
  if (NOTES_ROUTE_PATTERN.test(pathname)) return 'rgb(96 165 250 / 0.4)';
  if (SCHEDULE_ROUTE_PATTERN.test(pathname)) return 'rgb(96 165 250 / 0.4)';
  return null;
}

type HeaderScreenMeta = {
  label: string;
  hasSessionsPanel: boolean;
};

function getHeaderScreenMeta(pathname: string): HeaderScreenMeta | null {
  if (CHAT_ROUTE_PATTERN.test(pathname)) {
    const isDefaultChat = pathname.includes('/chat/default');

    return {
      label: pathname.includes('/chat/think')
        ? 'Think'
        : pathname.includes('/chat/test')
          ? 'Test'
          : pathname.includes('/chat/sim')
            ? 'Sim'
            : 'DNX',
      hasSessionsPanel: !isDefaultChat,
    };
  }

  if (NOTES_ROUTE_PATTERN.test(pathname)) {
    return {
      label: 'Resumos',
      hasSessionsPanel: true,
    };
  }

  if (SCHEDULE_ROUTE_PATTERN.test(pathname)) {
    return {
      label: 'Agenda',
      hasSessionsPanel: false,
    };
  }

  return null;
}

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
  const isAdminRoute = pathname === '/app' || pathname.startsWith('/app/');
  const hideAIButton = isAdminRoute || pathname.includes('chat/default');
  const headerScreenMeta = getHeaderScreenMeta(pathname);
  const moduleGradientColor = getModuleGradientColor(pathname);
  const showSessionsPanelButton =
    !!headerScreenMeta?.hasSessionsPanel && !isSessionsPanelOpen;

  return (
    <div className='flex flex-col h-full'>
      <Head title={typeof title === 'string' ? title : ''} />
      <header className='relative flex items-center justify-between p-4 pb-2 pt-1 border-b border-border/40 shrink-0'>
        {moduleGradientColor && (
          <div
            className='absolute bottom-0 left-0 right-0 h-px'
            style={{
              background: `linear-gradient(to right, transparent 0%, ${moduleGradientColor} 25%, transparent 75%)`,
            }}
          />
        )}
        <div className='flex items-center gap-1 min-w-0'>
          {showSessionsPanelButton && (
            <Button
              variant='ghost'
              size='icon'
              onClick={openSessionsPanel}
              title={
                NOTES_ROUTE_PATTERN.test(pathname)
                  ? 'Abrir resumos'
                  : 'Abrir conversas'
              }
              className='h-8 w-8 text-muted-foreground hover:text-foreground'
            >
              <LeftToRightListBulletIcon className='h-[1.1rem] w-[1.1rem]' />
            </Button>
          )}
          <SidebarTrigger />
          {headerScreenMeta && (
            <span className='truncate pl-1 text-sm font-semibold text-foreground'>
              {headerScreenMeta.label}
            </span>
          )}
          {!headerScreenMeta && !hideTitle && (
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
              title='MDX AI (⌘J)'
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
        {!isAdminRoute && <AISidebar />}
      </div>
    </div>
  );
};
