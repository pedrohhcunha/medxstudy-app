import { IconPhoto, IconUpload, IconX } from '@tabler/icons-react';
import * as React from 'react';
import { type UseFormRegisterReturn } from 'react-hook-form';

import { cn } from '@/lib/utils';

import { Button } from '../button';

import {
  FieldWrapper,
  type FieldWrapperPassThroughProps,
} from './field-wrapper';

export type FileUploadProps = React.InputHTMLAttributes<HTMLInputElement> &
  FieldWrapperPassThroughProps & {
    className?: string;
    registration: Partial<UseFormRegisterReturn>;
    preview?: string | null;
    onRemove?: () => void;
  };

export const FileUpload = React.forwardRef<HTMLInputElement, FileUploadProps>(
  (
    {
      className,
      label,
      error,
      registration,
      preview,
      onRemove,
      accept = 'image/*',
      ...props
    },
    ref,
  ) => {
    const inputRef = React.useRef<HTMLInputElement>(null);
    const [dragActive, setDragActive] = React.useState(false);

    const handleButtonClick = (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      inputRef.current?.click();
    };

    const onDrop = React.useCallback((e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      e.stopPropagation();
      setDragActive(false);

      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        const file = e.dataTransfer.files[0];
        if (inputRef.current) {
          const dataTransfer = new DataTransfer();
          dataTransfer.items.add(file);
          inputRef.current.files = dataTransfer.files;
          inputRef.current.dispatchEvent(
            new Event('change', { bubbles: true }),
          );
        }
      }
    }, []);

    const onDragOver = React.useCallback(
      (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(true);
      },
      [],
    );

    const onDragLeave = React.useCallback(
      (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
      },
      [],
    );

    return (
      <FieldWrapper label={label} error={error}>
        <div
          className={cn(
            'relative flex flex-col items-center gap-4 rounded-lg border-2 border-dashed border-muted-foreground/25 p-6 transition-colors',
            dragActive && 'border-primary/50 bg-primary/5',
            className,
          )}
          onDrop={onDrop}
          onDragOver={onDragOver}
          onDragLeave={onDragLeave}
        >
          <input
            type='file'
            accept={accept}
            className='hidden'
            ref={(e) => {
              if (typeof ref === 'function') {
                ref(e);
              } else if (ref) {
                ref.current = e;
              }
              inputRef.current = e;
            }}
            {...registration}
            {...props}
          />

          {preview ? (
            <div className='relative'>
              <img
                src={preview}
                alt='Upload preview'
                className='h-32 w-32 rounded-full object-cover'
              />
              {onRemove && (
                <Button
                  type='button'
                  variant='destructive'
                  size='icon'
                  className='absolute -right-2 -top-2 size-6'
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onRemove();
                  }}
                >
                  <IconX className='size-4' />
                </Button>
              )}
            </div>
          ) : (
            <div className='flex flex-col items-center gap-2'>
              <div className='rounded-full bg-muted p-4'>
                <IconPhoto className='size-8 text-muted-foreground' />
              </div>
              <div className='flex flex-col items-center gap-1'>
                <p className='text-sm font-medium'>
                  <span className='text-primary'>Clique para enviar</span> ou
                  arraste e solte
                </p>
                <p className='text-xs text-muted-foreground'>
                  SVG, PNG, JPG ou GIF (max. 5MB)
                </p>
              </div>
            </div>
          )}

          <Button type='button' variant='outline' onClick={handleButtonClick}>
            <IconUpload className='mr-2 size-4 inline' />
            Selecionar arquivo
          </Button>
        </div>
      </FieldWrapper>
    );
  },
);

FileUpload.displayName = 'FileUpload';
