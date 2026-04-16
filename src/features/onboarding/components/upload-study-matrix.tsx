import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useRef, useState } from 'react';
import { Label } from 'recharts';
import { toast } from 'sonner';

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

export const StudyMatrixUpload = ({
  handleFileChange,
  handleConfirm,
  isSaving,
  variant,
  initialFileName,
  fileUrl,
  onRemove,
}: {
  handleFileChange: (file: File | null) => void;
  handleConfirm?: () => void;
  isSaving: boolean;
  variant?: 'onboarding' | 'edit';
  initialFileName?: string;
  fileUrl?: string;
  onRemove?: () => void;
}) => {
  const [localFile, setLocalFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const validateAndSet = (f: File | null) => {
    setError(null);
    if (!f) {
      setLocalFile(null);
      handleFileChange(null);
      return;
    }
    if (f.type !== 'application/pdf') {
      setError('Apenas arquivos PDF são aceitos.');
      toast.error('Apenas arquivos PDF são aceitos.');
      return;
    }
    if (f.size > MAX_FILE_SIZE) {
      setError('Arquivo muito grande. Máx 10MB.');
      toast.error('Arquivo muito grande. Máx 10MB.');
      return;
    }
    setLocalFile(f);
    handleFileChange(f);
  };

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    validateAndSet(e.target.files?.[0] ?? null);
  };

  const onDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const f = e.dataTransfer.files?.[0] ?? null;
    validateAndSet(f);
  };

  const onDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const removeFile = () => {
    setLocalFile(null);
    handleFileChange(null);

    if (onRemove) onRemove();

    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div className='w-full flex flex-col gap-3'>
      <div>
        <Label className='mb-1'>Matriz curricular (PDF)</Label>
        <div
          onDrop={onDrop}
          onDragOver={onDragOver}
          role='button'
          tabIndex={0}
          onKeyDown={() => {}}
          className={cn(
            'border border-dashed rounded-md p-4 flex items-center justify-between gap-4 transition-colors',
            variant === 'onboarding' && [
              'cursor-pointer',
              'border-primary/40 bg-primary/5 p-6',
              'hover:bg-primary/10',
            ],
            variant === 'edit' && [
              'bg-transparent dark:bg-white/5 dark:backdrop-blur-[20px]',
              'border-input dark:border-white/10',
              'shadow-none dark:shadow-[0px_1px_0px_0px_rgba(0,0,0,0.05),0px_4px_4px_0px_rgba(0,0,0,0.05),0px_10px_10px_0px_rgba(0,0,0,0.1)]',
              'hover:border-border dark:hover:border-white/20 hover:bg-transparent dark:hover:bg-white/10',
            ],
          )}
        >
          <div className='flex items-center gap-3'>
            <div className='text-sm text-muted-foreground'>
              {localFile ? (
                <div>
                  <div className='font-medium'>{localFile.name}</div>
                  <div className='text-xs text-muted-foreground'>
                    {(localFile.size / 1024 / 1024).toFixed(2)} MB
                  </div>
                </div>
              ) : initialFileName ? (
                <div>
                  <a
                    href={fileUrl}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='font-medium hover:text-primary transition cursor-pointer'
                  >
                    {initialFileName}
                  </a>
                  <div className='text-xs text-muted-foreground'>
                    Arquivo já enviado
                  </div>
                </div>
              ) : (
                <div>
                  Arraste e solte o PDF aqui ou
                  <button
                    type='button'
                    className='ml-2 underline'
                    onClick={() => inputRef.current?.click()}
                  >
                    selecione um arquivo
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className='flex items-center gap-2'>
            {(localFile || initialFileName) && (
              <Button
                type='button'
                variant='ghost'
                size='sm'
                onClick={removeFile}
                disabled={isSaving}
              >
                Remover
              </Button>
            )}
            <input
              ref={inputRef}
              type='file'
              accept='application/pdf'
              className='hidden'
              onChange={onInputChange}
            />
            {variant !== 'edit' && handleConfirm && (
              <Button
                type='button'
                onClick={handleConfirm}
                disabled={!localFile || isSaving}
              >
                {isSaving ? 'Enviando...' : 'Confirmar'}
              </Button>
            )}
          </div>
        </div>
        {error && <p className='text-sm text-red-500 mt-2'>{error}</p>}
      </div>
    </div>
  );
};
