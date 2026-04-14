import { Cancel01Icon } from 'hugeicons-react';
import * as React from 'react';

import { useDisclosure } from '@/hooks/use-disclosure';

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../dialog';

type FormDialogProps = {
  isDone: boolean;
  triggerButton: React.ReactElement;
  submitButton: React.ReactElement;
  title: string;
  children?: React.ReactNode;
  description?: string;
  maxWidthClassName?: string;
};

export const FormDialog = ({
  title,
  children,
  isDone,
  triggerButton,
  submitButton,
  description,
  maxWidthClassName = 'max-w-[calc(100vw-1rem)] sm:max-w-[540px]',
}: FormDialogProps) => {
  const { close, open, isOpen } = useDisclosure();

  React.useEffect(() => {
    if (isDone) {
      close();
    }
  }, [isDone, close]);

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(next) => {
        if (!next) {
          close();
        } else {
          open();
        }
      }}
    >
      <DialogTrigger asChild>{triggerButton}</DialogTrigger>
      <DialogContent
        className={`p-0 flex flex-col justify-between ${maxWidthClassName} !overflow-hidden rounded-2xl sm:rounded-6xl border dark:border-border/60 dark:bg-background/95 max-h-[calc(100dvh-1rem)] sm:max-h-[90vh]`}
        showCloseButton={false}
      >
        <div className='flex flex-col min-h-0'>
          <DialogHeader className='relative p-6 py-4 overflow-hidden mb-0 border-b dark:border-border/40 flex-shrink-0'>
            <div className='relative z-10 flex items-center justify-between h-10 mb-0'>
              <DialogTitle className='font-light leading-none'>
                {title}
              </DialogTitle>
              <DialogClose asChild>
                <button
                  type='button'
                  aria-label='Fechar'
                  className='inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:text-foreground hover:bg-muted/30 transition cursor-pointer'
                >
                  <Cancel01Icon className='size-4' />
                </button>
              </DialogClose>
            </div>
            <DialogDescription
              className={`relative z-10 ${description ? '' : 'sr-only'}`}
            >
              {description ?? title}
            </DialogDescription>
            <div className='absolute -top-4 -left-4 w-40 h-40 bg-gradient-to-br from-primary/40 to-primary-darker/20 rounded-full blur-2xl pointer-events-none'></div>

            <div className='absolute -top-6 -right-6 w-48 h-48 bg-gradient-to-bl from-primary-darker/35 to-primary-lighter/15 rounded-full blur-2xl pointer-events-none'></div>

            <div className='absolute top-1/2 -left-2 w-36 h-36 bg-gradient-to-tr from-primary-lighter to-primary/15 rounded-full blur-2xl pointer-events-none'></div>

            <div className='absolute top-1/2 -right-2 w-36 h-36 bg-gradient-to-bl from-primary-darker/30 to-primary-lighter/12 rounded-full blur-2xl pointer-events-none'></div>

            <div className='absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-32 h-32 bg-gradient-to-t from-primary-lighter/25 to-primary-darker/10 rounded-full blur-2xl pointer-events-none'></div>

            <div className='absolute inset-0 bg-gradient-to-r from-primary/3 via-primary-lighter/10 to-primary-darker/3 pointer-events-none rounded-lg'></div>
          </DialogHeader>
          <div className='p-6 flex-1 overflow-y-auto overflow-x-hidden min-h-0'>
            {children}
          </div>
        </div>
        <DialogFooter className='p-6 border-t dark:border-border/40 flex items-center justify-center'>
          {submitButton}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
