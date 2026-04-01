import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { formatDate, formatFileSize } from '@/lib/utils';
import type { Document } from '@/types/api';
import {
  getDocumentSubjectsLabel,
  getDocumentTypeLabel,
} from '../lib/constants';

import { File01Icon } from 'hugeicons-react';

type DocumentViewDialogProps = {
  document: Document;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export const DocumentViewDialog = ({
  document,
  open,
  onOpenChange,
}: DocumentViewDialogProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='max-w-lg'>
        <DialogHeader>
          <div className='flex items-center gap-3 max-w-100'>
            <div className='size-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0'>
              <File01Icon className='size-6 text-primary' />
            </div>
            <DialogTitle className='text-lg truncate'>
              {document?.metadata?.title}
            </DialogTitle>
          </div>
        </DialogHeader>
        <div className='space-y-4'>
          <div className='grid gap-3 text-sm'>
            <AttributeRow label='Assunto' value={document.metadata?.topic} />
            <AttributeRow
              label='Assuntos'
              value={getDocumentSubjectsLabel(
                document.metadata?.subjects ??
                  (document.metadata?.topic
                    ? [String(document.metadata.topic)]
                    : undefined),
              )}
            />
            <AttributeRow
              label='Tipo'
              value={getDocumentTypeLabel(
                document.metadata?.type ??
                  (document.metadata?.contentType
                    ? String(document.metadata.contentType)
                    : undefined),
              )}
            />
            <AttributeRow label='Tags' value={document.tags?.join(', ')} />

            <AttributeRow label='Tipo de arquivo' value={document.fileType} />
            <AttributeRow
              label='Tamanho'
              value={formatFileSize(document.fileSize)}
            />
            <AttributeRow
              label='Data de upload'
              value={formatDate(
                typeof document.uploadDate === 'string'
                  ? document.uploadDate
                  : (document.uploadDate as Date).toISOString(),
              )}
            />
          </div>
          {document.fileUrl && (
            <a
              href={document.fileUrl}
              target='_blank'
              rel='noopener noreferrer'
              className='inline-flex items-center justify-center rounded-md text-sm font-medium bg-primary text-primary-foreground h-9 px-4 py-2 hover:bg-primary/90'
            >
              Abrir arquivo
            </a>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

const AttributeRow = ({ label, value }: { label: string; value?: string }) => {
  return (
    <div className='flex justify-between'>
      <span className='text-muted-foreground'>{label}</span>
      <span className='font-medium'>{value || '-'}</span>
    </div>
  );
};
