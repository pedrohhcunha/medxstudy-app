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
  const { title, trigger, children, footer, open, onOpenChange } = props;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent
        className='p-0 flex w-full flex-col justify-between sm:max-w-[640px] max-w-[840px] !overflow-hidden rounded-6xl border dark:border-[color:var(--color-filmavys-navy)]/60 dark:bg-[color:var(--color-surface-accent-tint-40)]'
        showCloseButton={false}
      >
        <div className='flex flex-col'>
          <DialogHeader className='relative p-6 py-4 overflow-hidden mb-0 border-b dark:border-[color:var(--color-filmavys-navy)]/40'>
            <div className='relative z-10 flex items-center justify-between h-full mb-0'>
              <DialogTitle className='font-light'>{title}</DialogTitle>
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
            <DialogDescription className='relative z-10 sr-only'>
              {title}
            </DialogDescription>
            <div
              aria-hidden
              className='pointer-events-none absolute -left-8 -bottom-10 h-40 w-56 rounded-[20px] opacity-80'
              style={{
                background:
                  'linear-gradient(45deg, var(--primary-lighter), transparent 60%)',
              }}
            />
            <div
              aria-hidden
              className='pointer-events-none absolute -right-8 -top-10 h-40 w-56 rounded-[20px] opacity-80'
              style={{
                background:
                  'linear-gradient(225deg, var(--primary-darker), transparent 60%)',
              }}
            />
          </DialogHeader>
          <div className='p-6'>{children}</div>
        </div>
        <DialogFooter className='p-6 pt-0'>{footer}</DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
