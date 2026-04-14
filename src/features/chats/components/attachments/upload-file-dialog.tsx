import { useCallback, useState } from 'react';
import axios from 'axios';
import { useDropzone } from 'react-dropzone';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import NiceModal, { useModal } from '@ebay/nice-modal-react';
import {
  Upload02Icon,
  File01Icon,
  Image01Icon,
  Video01Icon,
  Mic01Icon,
  Cancel01Icon,
  Loading03Icon,
  CheckmarkCircle01Icon,
} from 'hugeicons-react';
import { cn } from '@/lib/utils';
import { toast } from '@/components/ui/sonner';
import { Button } from '@/components/ui/button';
import { useUploadDocument } from '@/features/documents/hooks/use-upload-document';
import type { Document } from '@/types/api';

interface UploadFileDialogProps {
  onUploadComplete?: (documents: Document[]) => void;
  currentAttachmentsCount?: number;
  onDialogClosed?: () => void;
}

interface FileWithProgress {
  id?: string;
  file: File;
  status: 'pending' | 'uploading' | 'completed' | 'error';
  error?: string;
}

const getFileIcon = (file: File) => {
  if (file.type.startsWith('image/')) return Image01Icon;
  if (file.type.startsWith('video/')) return Video01Icon;
  if (file.type.startsWith('audio/')) return Mic01Icon;
  return File01Icon;
};

const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
};

const MAX_FILE_SIZE = 25 * 1024 * 1024; // 25MB
const MAX_FILES = 5;

const getUploadErrorMessage = (error: unknown): string => {
  if (axios.isAxiosError(error)) {
    if (!error.response) {
      return 'Falha de rede durante o envio. Verifique sua conexao e tente novamente.';
    }

    const message = error.response.data?.message;

    if (Array.isArray(message)) {
      return message.join(' ');
    }

    if (typeof message === 'string') {
      return message;
    }
  }

  return 'Nao foi possivel enviar o arquivo.';
};

export const UploadFileDialog = NiceModal.create(
  ({
    onUploadComplete,
    currentAttachmentsCount = 0,
    onDialogClosed,
  }: UploadFileDialogProps) => {
    const { remove, visible } = useModal();
    const [files, setFiles] = useState<FileWithProgress[]>([]);
    const [isUploading, setIsUploading] = useState(false);

    const { mutateAsync: uploadDocument } = useUploadDocument();

    const onDrop = useCallback(
      (acceptedFiles: File[], rejectedFiles: any[]) => {
        if (rejectedFiles.length > 0) {
          rejectedFiles.forEach((rejection) => {
            const isTooLarge = rejection.errors.some(
              (e: any) => e.code === 'file-too-large',
            );
            const isInvalidType = rejection.errors.some(
              (e: any) => e.code === 'file-invalid-type',
            );

            if (isTooLarge) {
              toast.error('Arquivo muito grande!', {
                description: `${rejection.file.name} excede o limite permitido de 25MB.`,
              });
            } else if (isInvalidType) {
              toast.error('Tipo de arquivo não permitido!', {
                description: `${rejection.file.name} não é um formato suportado.`,
              });
            }
          });
        }

        const totalSelected =
          currentAttachmentsCount + files.length + acceptedFiles.length;

        if (totalSelected > MAX_FILES) {
          toast.error('Limite de arquivos excedido!', {
            description: `Você pode anexar no máximo ${MAX_FILES} arquivos por interação.`,
          });
          return;
        }

        const validFiles = acceptedFiles.filter(
          (file) => file.size <= MAX_FILE_SIZE,
        );

        const newFiles: FileWithProgress[] = validFiles.map((file) => ({
          file,
          status: 'pending',
        }));
        setFiles((prev) => [...prev, ...newFiles]);
      },
      [currentAttachmentsCount, files.length],
    );

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
      onDrop,
      disabled: isUploading,
      multiple: true,
      maxSize: MAX_FILE_SIZE,
      accept: {
        'application/pdf': ['.pdf'],
        'text/plain': ['.txt'],
        'text/csv': ['.csv'],
        'text/markdown': ['.md', '.markdown'],
        'text/x-markdown': ['.md', '.markdown'],
        'audio/mpeg': ['.mp3'],
        'audio/wav': ['.wav'],
        'audio/x-wav': ['.wav'],
        'audio/webm': ['.webm'],
        'audio/mp4': ['.m4a', '.mp4'],
        'audio/ogg': ['.ogg'],
        'audio/flac': ['.flac'],
        'image/jpeg': ['.jpg', '.jpeg'],
        'image/png': ['.png'],
        'image/webp': ['.webp'],
        'image/gif': ['.gif'],
        'image/svg+xml': ['.svg'],
      },
    });

    const removeFile = (index: number) => {
      if (isUploading) return;
      setFiles((prev) => prev.filter((_, i) => i !== index));
    };

    const handleUpload = async () => {
      if (files.length === 0 || isUploading) return;

      const filesToUpload = [...files];
      setIsUploading(true);
      remove();
      onDialogClosed?.();
      setTimeout(() => setFiles([]), 300);

      toast.success('Upload iniciado', {
        description:
          'Voce pode continuar usando o chat. O envio e o processamento seguem em segundo plano.',
      });

      void (async () => {
        try {
          const settledUploads = await Promise.allSettled(
            filesToUpload.map((fileItem) =>
              uploadDocument({ file: fileItem.file }),
            ),
          );

          const uploadedDocuments: Document[] = [];
          const failedMessages: string[] = [];

          settledUploads.forEach((result) => {
            if (result.status === 'fulfilled') {
              uploadedDocuments.push(result.value);
              return;
            }

            const message = getUploadErrorMessage(result.reason);
            failedMessages.push(message);
          });

          if (uploadedDocuments.length > 0) {
            onUploadComplete?.(uploadedDocuments);
          }

          if (failedMessages.length > 0) {
            const uniqueMessages = Array.from(new Set(failedMessages));
            toast.error('Alguns uploads falharam', {
              description: uniqueMessages[0],
            });
          }

          if (uploadedDocuments.length > 0) {
            toast.success('Upload concluido!', {
              description: `${uploadedDocuments.length} arquivo(s) enviado(s). A IA esta processando os documentos.`,
            });
          }
        } finally {
          setIsUploading(false);
        }
      })();
    };

    const handleClose = () => {
      if (isUploading) return;
      remove();
      onDialogClosed?.();
      setTimeout(() => setFiles([]), 300);
    };

    return (
      <Dialog open={visible} onOpenChange={handleClose}>
        <DialogContent className='max-w-2xl max-h-[90vh] overflow-hidden flex flex-col'>
          <DialogHeader>
            <DialogTitle>Upload de arquivo</DialogTitle>
          </DialogHeader>

          <div className='flex flex-col gap-4 flex-1 overflow-hidden'>
            <div
              {...getRootProps()}
              className={cn(
                'relative flex min-h-[200px] cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-8 text-center transition-all duration-200',
                'bg-muted/30 hover:bg-muted/50',
                isDragActive &&
                  'border-primary bg-primary/5 scale-[1.02] shadow-lg',
                isUploading && 'cursor-not-allowed opacity-60',
              )}
            >
              <input {...getInputProps()} />
              <div className='flex flex-col items-center gap-4'>
                <div className='w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center'>
                  <Upload02Icon className='size-8 text-primary' />
                </div>
                {isDragActive ? (
                  <p className='text-lg font-semibold text-foreground'>
                    Solte os arquivos aqui
                  </p>
                ) : (
                  <div className='space-y-2'>
                    <p className='text-sm font-medium text-foreground'>
                      <span className='text-primary font-semibold'>
                        Clique para fazer upload
                      </span>{' '}
                      ou arraste e solte
                    </p>
                    <p className='text-xs text-muted-foreground'>
                      PDF, TXT, CSV, MD, Imagens e Áudios até 25MB (Limite de 5
                      arquivos por interação)
                    </p>
                  </div>
                )}
              </div>
            </div>

            {files.length > 0 && (
              <div className='flex-1 overflow-y-auto space-y-2 min-h-0'>
                <p className='text-sm font-medium text-foreground'>
                  Arquivos selecionados ({files.length})
                </p>
                <div className='space-y-2'>
                  {files.map((fileItem, index) => {
                    const Icon = getFileIcon(fileItem.file);
                    const { status, file, error } = fileItem;
                    const isCompleted = status === 'completed';
                    const isError = status === 'error';
                    const isUploadingFile = status === 'uploading';

                    return (
                      <div
                        key={index}
                        className={cn(
                          'flex items-center gap-3 p-3 rounded-lg border bg-card transition-all',
                          isCompleted && 'border-green-500/50 bg-green-500/5',
                          isError && 'border-destructive/50 bg-destructive/5',
                        )}
                      >
                        <div
                          className={cn(
                            'w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0',
                            isCompleted
                              ? 'bg-green-500/10'
                              : isError
                                ? 'bg-destructive/10'
                                : 'bg-primary/10',
                          )}
                        >
                          {isCompleted ? (
                            <CheckmarkCircle01Icon className='size-5 text-green-500' />
                          ) : isUploadingFile ? (
                            <Loading03Icon className='size-5 text-primary animate-spin' />
                          ) : (
                            <Icon
                              className={cn(
                                'size-5',
                                isError ? 'text-destructive' : 'text-primary',
                              )}
                            />
                          )}
                        </div>

                        <div className='flex-1 min-w-0'>
                          <p
                            className={cn(
                              'text-sm font-medium truncate',
                              isError && 'text-destructive',
                            )}
                          >
                            {file.name}
                          </p>
                          <p className='text-xs text-muted-foreground'>
                            {formatFileSize(file.size)}
                          </p>
                          {isError && error && (
                            <p className='text-xs text-destructive mt-1'>
                              {error}
                            </p>
                          )}
                        </div>

                        {!isUploading && (
                          <Button
                            type='button'
                            variant='ghost'
                            size='icon'
                            className='h-8 w-8 flex-shrink-0'
                            onClick={() => removeFile(index)}
                          >
                            <Cancel01Icon className='size-4' />
                          </Button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            <div className='flex justify-end gap-2 pt-2 border-t'>
              <Button
                type='button'
                variant='outline'
                onClick={handleClose}
                disabled={isUploading}
              >
                Cancelar
              </Button>
              <Button
                type='button'
                onClick={handleUpload}
                disabled={files.length === 0 || isUploading}
                isLoading={isUploading}
              >
                Enviar ({files.length})
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    );
  },
);
