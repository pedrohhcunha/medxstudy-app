import * as React from 'react';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './dialog';

type GradientDialogProps = {
  title: string;
  trigger: React.ReactElement;
  headerRight?: React.ReactNode;
  children: React.ReactNode;
  footer?: React.ReactNode;
  open?: boolean;
  onOpenChange?: (v: boolean) => void;
};

export function GradientDialog(props: GradientDialogProps) {
  const { title, trigger, children, footer, open, onOpenChange, headerRight } =
    props;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent
        className='p-0 flex flex-col justify-between max-w-[calc(100vw-1rem)] sm:max-w-[640px] !overflow-hidden rounded-2xl sm:rounded-6xl border dark:border-border/60 dark:bg-background/95 max-h-[calc(100dvh-1rem)] sm:max-h-[90vh]'
        showCloseButton={false}
      >
        <div className='flex flex-col min-h-0 flex-1'>
          <DialogHeader className='relative p-6 py-4 overflow-hidden mb-0 border-b dark:border-border/40 shrink-0'>
            <div className='relative z-10 flex items-center justify-between gap-3 h-full mb-0'>
              <DialogTitle className='font-light flex items-center gap-2 min-w-0'>
                {title}
              </DialogTitle>
              <div className='flex items-center gap-2 shrink-0'>
                {headerRight}
                <DialogClose asChild>
                  <button
                    type='button'
                    aria-label='Fechar'
                    className='inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:text-foreground hover:bg-muted/30 transition cursor-pointer'
                  >
                    <svg
                      viewBox='0 0 24 24'
                      className='size-4'
                      stroke='currentColor'
                      fill='none'
                    >
                      <path
                        d='M18 6L6 18M6 6l12 12'
                        strokeWidth='2'
                        strokeLinecap='round'
                      />
                    </svg>
                  </button>
                </DialogClose>
              </div>
            </div>
            <DialogDescription className='relative z-10 sr-only'>
              {title}
            </DialogDescription>

            {/* Gradient Effects */}
            <div className='absolute -top-4 -left-4 w-40 h-40 bg-gradient-to-br from-primary/40 to-primary-darker/20 rounded-full blur-2xl pointer-events-none'></div>

            <div className='absolute -top-6 -right-6 w-48 h-48 bg-gradient-to-bl from-primary-darker/35 to-primary-lighter/15 rounded-full blur-2xl pointer-events-none'></div>

            <div className='absolute top-1/2 -left-2 w-36 h-36 bg-gradient-to-tr from-primary-lighter to-primary/15 rounded-full blur-2xl pointer-events-none'></div>

            <div className='absolute top-1/2 -right-2 w-36 h-36 bg-gradient-to-bl from-primary-darker/30 to-primary-lighter/12 rounded-full blur-2xl pointer-events-none'></div>

            <div className='absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-32 h-32 bg-gradient-to-t from-primary-lighter/25 to-primary-darker/10 rounded-full blur-2xl pointer-events-none'></div>

            <div className='absolute inset-0 bg-gradient-to-r from-primary/3 via-primary-lighter/10 to-primary-darker/3 pointer-events-none rounded-lg'></div>
          </DialogHeader>
          <div className='p-6 overflow-y-auto flex-1'>{children}</div>
        </div>
        {footer && (
          <DialogFooter className='p-3 border-t'>{footer}</DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
}
