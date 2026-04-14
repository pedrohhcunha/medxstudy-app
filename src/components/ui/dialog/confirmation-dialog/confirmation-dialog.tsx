import { Alert01Icon, InformationCircleIcon } from 'hugeicons-react';
import * as React from 'react';
import { useEffect } from 'react';

import { Button } from '@/components/ui/button';
import { useDisclosure } from '@/hooks/use-disclosure';
import { cn } from '@/lib/utils';

import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../dialog';

export type ConfirmationDialogProps = {
  triggerButton: React.ReactElement;
  confirmButton: React.ReactElement;
  title: string;
  body?: string;
  cancelButtonText?: string;
  icon?: 'danger' | 'info';
  isDone?: boolean;
  customIcon?: React.ReactElement;
};

export const ConfirmationDialog = ({
  triggerButton,
  confirmButton,
  title,
  body = '',
  cancelButtonText = 'Cancelar',
  icon = 'danger',
  isDone = false,
  customIcon,
}: ConfirmationDialogProps) => {
  const { close, open, isOpen } = useDisclosure();
  const cancelButtonRef = React.useRef(null);

  useEffect(() => {
    if (isDone) {
      close();
    }
  }, [isDone, close]);

  const isDanger = icon === 'danger';

  const renderIcon = () => {
    if (customIcon) {
      return React.cloneElement(customIcon as React.ReactElement<any>, {
        className: 'size-6',
      });
    }

    if (isDanger) {
      return <Alert01Icon className='size-6' aria-hidden='true' />;
    }

    return <InformationCircleIcon className='size-6' aria-hidden='true' />;
  };

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(isOpen) => {
        if (!isOpen) {
          close();
        } else {
          open();
        }
      }}
    >
      <DialogTrigger asChild>{triggerButton}</DialogTrigger>
      <DialogContent
        className='max-w-[calc(100vw-1rem)] sm:max-w-100 p-0 overflow-hidden! border border-border/60 rounded-2xl! gap-0 max-h-[calc(100dvh-1rem)] sm:max-h-[90vh]'
        showCloseButton={false}
      >
        {/* Header with gradient blobs */}
        <div className='relative px-6 pt-8 pb-6 overflow-hidden'>
          {/* Background gradient blobs */}
          <div
            className={cn(
              'absolute -top-6 -left-6 w-32 h-32 rounded-full blur-2xl pointer-events-none',
              isDanger
                ? 'bg-linear-to-br from-red-500/20 to-red-600/10'
                : 'bg-linear-to-br from-primary/20 to-primary/10',
            )}
          />
          <div
            className={cn(
              'absolute -top-4 -right-8 w-40 h-40 rounded-full blur-2xl pointer-events-none',
              isDanger
                ? 'bg-linear-to-bl from-red-400/15 to-red-600/5'
                : 'bg-linear-to-bl from-primary-lighter/15 to-primary/5',
            )}
          />
          <div
            className={cn(
              'absolute bottom-0 left-1/2 -translate-x-1/2 w-28 h-28 rounded-full blur-2xl pointer-events-none',
              isDanger
                ? 'bg-linear-to-t from-red-500/10 to-transparent'
                : 'bg-linear-to-t from-primary/10 to-transparent',
            )}
          />

          {/* Icon */}
          <div className='relative z-10 flex flex-col items-center gap-5'>
            <div className='relative'>
              {/* Pulsing rings */}
              <div
                className={cn(
                  'absolute inset-0 flex items-center justify-center',
                )}
              >
                <div
                  className={cn(
                    'absolute w-16 h-16 rounded-full animate-pulse',
                    isDanger ? 'bg-red-500/8' : 'bg-primary/8',
                  )}
                  style={{ animationDuration: '2.5s' }}
                />
                <div
                  className={cn(
                    'absolute w-20 h-20 rounded-full animate-pulse',
                    isDanger ? 'bg-red-500/5' : 'bg-primary/5',
                  )}
                  style={{ animationDuration: '3s', animationDelay: '0.3s' }}
                />
              </div>
              {/* Icon circle */}
              <div
                className={cn(
                  'relative z-10 flex items-center justify-center w-14 h-14 rounded-2xl border shadow-lg',
                  isDanger
                    ? 'bg-linear-to-br from-red-500 to-red-600 border-red-400/30 text-white shadow-red-500/20'
                    : 'bg-linear-to-br from-primary to-primary-darker border-primary/30 text-primary-foreground shadow-primary/20',
                )}
              >
                {renderIcon()}
              </div>
            </div>

            {/* Title & Body */}
            <DialogHeader className='text-center space-y-2'>
              <DialogTitle className='text-lg font-semibold tracking-tight text-center'>
                {title}
              </DialogTitle>
              {body && (
                <p className='text-sm text-muted-foreground leading-relaxed'>
                  {body}
                </p>
              )}
            </DialogHeader>
          </div>
        </div>

        {/* Footer */}
        <DialogFooter className='px-6 pb-6 pt-2 flex-col-reverse sm:flex-row gap-2.5 justify-center! items-center w-full'>
          <Button
            ref={cancelButtonRef}
            variant='outline'
            onClick={close}
            className='w-full sm:w-auto'
            size='default'
          >
            {cancelButtonText}
          </Button>
          <div className='w-full sm:w-auto *:w-full'>{confirmButton}</div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
