import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import {
  Image02Icon,
  Upload02Icon,
  Cancel01Icon,
  Loading03Icon,
} from 'hugeicons-react';
import { toast } from '@/components/ui/sonner';
import { cn } from '@/lib/utils';
import {
  FieldWrapper,
  type FieldWrapperPassThroughProps,
} from '@/components/ui/form';
import { uploadApi } from '@/lib/upload';

interface ImageInputProps extends FieldWrapperPassThroughProps {
  value?: string;
  onChange?: (url: string | null) => void;
  onBlur?: () => void;
  disabled?: boolean;
  className?: string;
  maxSize?: number;
  maxFiles?: number;
  isPublic?: boolean;
}

export const ImageInput = ({
  label,
  error,
  value,
  onChange,
  onBlur,
  disabled,
  className,
  maxSize = 1024 * 1024 * 5,
  maxFiles = 1,
  isPublic = false,
}: ImageInputProps) => {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      if (!acceptedFiles.length || !onChange) return;

      const file = acceptedFiles[0];

      const validation = uploadApi.validateImage(file);
      if (!validation.isValid) {
        toast.error('Erro!', {
          description: validation.error,
        });
        return;
      }

      try {
        setIsUploading(true);
        setUploadProgress(0);

        const uploadedUrl = await uploadApi.uploadFile({
          file,
          isPublic,
          onProgress: setUploadProgress,
        });

        onChange(uploadedUrl);
        toast.success('Sucesso!', {
          description: 'Imagem enviada com sucesso!',
        });
      } catch (error) {
        console.error('Upload error:', error);
        toast.error('Erro!', {
          description: 'Erro ao enviar imagem. Tente novamente.',
        });
      } finally {
        setIsUploading(false);
        setUploadProgress(0);
      }
    },
    [onChange, isPublic],
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.gif'],
    },
    maxFiles,
    maxSize,
    disabled: disabled || isUploading,
  });

  const clearImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onChange && !isUploading) {
      onChange(null);
    }
  };

  return (
    <FieldWrapper label={label} error={error}>
      <div
        {...getRootProps()}
        className={cn(
          'relative flex min-h-[200px] cursor-pointer flex-col items-center justify-center rounded-xl border p-6 text-center transition-all duration-200',
          'bg-transparent dark:bg-white/5 dark:backdrop-blur-[20px]',
          'border-input dark:border-white/10',
          'shadow-none dark:shadow-[0px_1px_0px_0px_rgba(0,0,0,0.05),0px_4px_4px_0px_rgba(0,0,0,0.05),0px_10px_10px_0px_rgba(0,0,0,0.1)]',
          'hover:border-border dark:hover:border-white/20 hover:bg-transparent dark:hover:bg-white/10',
          'focus-within:border-primary/50 focus-within:shadow-none dark:focus-within:shadow-[0px_1px_0px_0px_rgba(0,0,0,0.05),0px_4px_4px_0px_rgba(0,0,0,0.05),0px_10px_10px_0px_rgba(0,0,0,0.1),0_0_0_3px_rgba(27,100,211,0.1)]',
          isDragActive && 'border-primary/50 bg-primary/5',
          error && 'border-destructive/50 bg-destructive/5',
          (disabled || isUploading) && 'cursor-not-allowed opacity-60',
          className,
        )}
      >
        <input {...getInputProps({ onBlur })} />

        {value ? (
          <div className='relative group'>
            <div className='relative overflow-hidden rounded-full ring-2 ring-primary/10'>
              <img
                src={value}
                alt='Preview'
                className='h-32 w-32 object-cover'
              />
              <div className='absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center'>
                <span className='text-white text-xs font-medium'>
                  Alterar foto
                </span>
              </div>
            </div>
            {!disabled && !isUploading && (
              <button
                type='button'
                onClick={clearImage}
                className='absolute -right-2 -top-2 rounded-full bg-destructive p-1.5 text-white hover:bg-destructive/90 shadow-lg transition-all hover:scale-110'
                title='Remover imagem'
              >
                <Cancel01Icon className='size-4' />
              </button>
            )}
          </div>
        ) : (
          <div className='space-y-3'>
            <div className='flex flex-col items-center gap-3'>
              {isUploading ? (
                <>
                  <div className='w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center'>
                    <Loading03Icon className='size-6 animate-spin text-primary' />
                  </div>
                  <div className='space-y-1'>
                    <p className='text-sm font-medium text-foreground'>
                      Enviando imagem...
                    </p>
                    <p className='text-xs text-muted-foreground'>
                      {uploadProgress}%
                    </p>
                  </div>
                </>
              ) : isDragActive ? (
                <>
                  <div className='w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center'>
                    <Upload02Icon className='size-6 text-primary' />
                  </div>
                  <p className='text-sm font-medium text-foreground'>
                    Solte a imagem aqui
                  </p>
                </>
              ) : (
                <>
                  <div className='w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center'>
                    <Image02Icon className='size-6 text-primary' />
                  </div>
                  <div className='space-y-1'>
                    <div className='text-sm text-muted-foreground'>
                      <span className='font-semibold text-primary'>
                        Clique para fazer upload
                      </span>{' '}
                      ou arraste e solte
                    </div>
                    <p className='text-xs text-muted-foreground'>
                      PNG, JPG, JPEG ou GIF (máx. 5MB)
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </FieldWrapper>
  );
};
