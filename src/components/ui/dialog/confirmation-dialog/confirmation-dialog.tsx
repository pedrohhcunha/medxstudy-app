import { IconAlertCircle, IconInfoCircle } from '@tabler/icons-react';
import * as React from 'react';
import { useEffect } from 'react';

import { Button } from '@/components/ui/button';
import { useDisclosure } from '@/hooks/use-disclosure';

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

  const getIconColors = () => {
    if (icon === 'danger') {
      return {
        background: 'from-red-500 to-red-600',
        iconColor: 'text-error-subtle',
      };
    }
    return {
      background: 'from-blue-500 to-blue-600',
      iconColor: 'text-blue-100',
    };
  };

  const { background, iconColor } = getIconColors();

  const renderIcon = () => {
    if (customIcon) {
      return React.cloneElement(customIcon as React.ReactElement<any>, {
        className: `size-42 ${iconColor}`,
      });
    }

    if (icon === 'danger') {
      return (
        <IconAlertCircle
          className={`size-42 ${iconColor}`}
          aria-hidden='true'
        />
      );
    }

    return (
      <IconInfoCircle className={`size-42 ${iconColor}`} aria-hidden='true' />
    );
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
      <DialogContent className='sm:max-w-[425px] p-0 !overflow-hidden border-0 !rounded-3xl'>
        <div
          className={`relative bg-gradient-to-b ${background} px-6 pt-12 pb-20 rounded-t-3xl overflow-hidden`}
        >
          <div className='absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-background/20 to-transparent z-1' />

          <div className='absolute left-1/2 transform -translate-x-1/2 -bottom-12 z-0'>
            <div className='relative'>
              <div className='absolute inset-0 overflow-hidden'>
                {renderIcon()}
              </div>
              <div className='opacity-0'>{renderIcon()}</div>
            </div>
          </div>
        </div>

        <div className='px-6 py-4 pt-0 relative z-20'>
          <DialogHeader className='text-center space-y-3'>
            <DialogTitle className='text-xl font-medium text-center'>
              {title}
            </DialogTitle>
          </DialogHeader>

          {body && (
            <div className='mt-2 text-center z-10'>
              <p className='text-sm leading-relaxed'>{body}</p>
            </div>
          )}
        </div>

        <DialogFooter className='px-6 pb-6 pt-0 flex-col-reverse sm:flex-row gap-3 !justify-center items-center w-full relative z-20'>
          <Button
            ref={cancelButtonRef}
            variant='outline'
            onClick={close}
            className='w-full sm:w-auto'
            size='lg'
          >
            {cancelButtonText}
          </Button>
          <div className='w-full sm:w-auto'>{confirmButton}</div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
