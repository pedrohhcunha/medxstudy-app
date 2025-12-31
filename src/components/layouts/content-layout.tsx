import * as React from 'react';

import { Head } from '../seo';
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
        {rightContent && (
          <div className='flex gap-2 items-center'>{rightContent}</div>
        )}
      </header>
      <div className='mx-auto max-w-full h-full'>{children}</div>
    </>
  );
};
