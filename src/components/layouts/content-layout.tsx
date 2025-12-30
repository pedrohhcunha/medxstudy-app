import { IconDotsVertical } from '@tabler/icons-react';
import * as React from 'react';

import { useIsMobile } from '@/hooks/use-mobile';
import { Head } from '../seo';
import { Button } from '../ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';
import { SidebarTrigger } from '../ui/sidebar';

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
  const isMobile = useIsMobile();

  return (
    <>
      <Head title={title} />
      <div className='flex items-center gap-2 p-2 border-b border-border/40'>
        <SidebarTrigger />
        {!hideTitle && (
          <h1 className='text-xl font-semibold truncate'>{title}</h1>
        )}
      </div>
      {/* Botões no canto superior direito */}
      {rightContent && (
        <div className='fixed top-3 right-3 z-50 flex gap-2 items-center flex-wrap md:top-4 md:right-4'>
          <div className='hidden sm:flex gap-2 items-center flex-wrap'>
            {rightContent}
          </div>

          <div className='flex sm:hidden'>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant='outline' size='sm' className='px-2'>
                  <IconDotsVertical className='size-4' />
                  <span className='sr-only'>Abrir menu de ações</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align='end' className='w-auto min-w-[200px]'>
                <div className='flex flex-col gap-1 p-1'>{rightContent}</div>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      )}
      <div className={`py-6 ${isMobile ? 'pt-20' : ''}`}>
        <div className='mx-auto max-w-full p-4 pr-1 pl-5'>{children}</div>
      </div>
    </>
  );
};
