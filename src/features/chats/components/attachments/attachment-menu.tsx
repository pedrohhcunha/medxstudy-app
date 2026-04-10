import { useState } from 'react';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import {
  Attachment01Icon,
  CheckmarkCircle01Icon,
  Delete01Icon,
  FileUploadIcon,
  NoteIcon,
  File02Icon,
  Mic01Icon,
  Image01Icon,
  Loading03Icon,
  Pdf01Icon,
} from 'hugeicons-react';
import { Button } from '@/components/ui/button';
import { useGetStudentNotes } from '@/features/notes/api/use-get-student-notes';
import { useNoteSearch } from '@/features/notes/components/note-session-panel/use-note-search';
import { SearchInput } from '@/features/notes/components/note-session-panel/search-input';
import { cn } from '@/lib/utils';
import { Spinner } from '@/components/ui/spinner';
import { useModal } from '@ebay/nice-modal-react';
import { UploadFileDialog } from './upload-file-dialog';
import { useDocuments } from '@/features/documents/api/get-documents';
import { DocumentStatus, type Document, type Note } from '@/types/api';
import { Badge } from '@/components/ui/badge';
import { useDeleteDocument } from '@/features/documents/api/delete-document';
import { ConfirmationDialog } from '@/components/ui/dialog/confirmation-dialog/confirmation-dialog';

type AttachmentMenuProps = {
  children?: React.ReactNode;
  selectedNotes: Note[];
  selectedDocuments: Document[];
  onSelectDocuments: (document: Document) => void;
  onSelectNotes: (note: Note) => void;
};

type ActiveTab = 'files' | 'notes';

function getFileAppearance(fileName: string): {
  Icon: React.ElementType;
  bg: string;
  text: string;
  label: string;
} {
  const ext = fileName.split('.').pop()?.toLowerCase() ?? '';
  if (ext === 'pdf')
    return {
      Icon: Pdf01Icon,
      bg: 'bg-red-500/15',
      text: 'text-red-400',
      label: 'PDF',
    };
  if (['mp3', 'wav', 'webm', 'm4a', 'ogg', 'flac'].includes(ext))
    return {
      Icon: Mic01Icon,
      bg: 'bg-blue-500/15',
      text: 'text-blue-400',
      label: 'Áudio',
    };
  if (['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg'].includes(ext))
    return {
      Icon: Image01Icon,
      bg: 'bg-violet-500/15',
      text: 'text-violet-400',
      label: 'Imagem',
    };
  return {
    Icon: File02Icon,
    bg: 'bg-muted',
    text: 'text-muted-foreground',
    label: ext.toUpperCase() || 'Arquivo',
  };
}

export const AttachmentMenu = ({
  children,
  selectedNotes,
  selectedDocuments,
  onSelectDocuments,
  onSelectNotes,
}: AttachmentMenuProps) => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('files');
  const [open, setOpen] = useState(false);
  const [deletingDocumentId, setDeletingDocumentId] = useState<string | null>(
    null,
  );
  const { search, setSearch, debouncedSearch } = useNoteSearch();
  const uploadFileDialog = useModal(UploadFileDialog);
  const { mutate: deleteDocument } = useDeleteDocument({
    mutationConfig: {
      onSettled: () => setDeletingDocumentId(null),
    },
  });

  const { data: notes, isLoading: notesIsLoading } = useGetStudentNotes({
    page: 1,
    limit: 50,
    search: debouncedSearch,
  });

  const { data: documents, isLoading: documentsIsLoading } = useDocuments({
    page: 1,
    limit: 50,
    search: debouncedSearch,
    enableProcessingPolling: true,
  });

  const attachments = selectedNotes?.length + selectedDocuments?.length;
  const isAtLimit = attachments >= 5;

  const docList = documents?.data ?? [];
  const noteList = notes?.data ?? [];

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        {children || (
          <Button
            type='button'
            size='icon'
            variant='ghost'
            className='relative h-9 w-9 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors'
          >
            <Attachment01Icon className='size-5' />
            {attachments > 0 && (
              <span className='absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground leading-none'>
                {attachments}
              </span>
            )}
          </Button>
        )}
      </PopoverTrigger>

      <PopoverContent
        align='end'
        side='top'
        sideOffset={8}
        className='w-80 max-h-[calc(var(--radix-popover-content-available-height)-0.5rem)] p-0 rounded-xl border border-border/60 shadow-xl overflow-hidden flex flex-col'
      >
        {/* Header */}
        <div className='flex shrink-0 items-center gap-1 p-3 border-b border-border/50 bg-muted/30'>
          <button
            type='button'
            onClick={() => setActiveTab('files')}
            className={cn(
              'flex-1 py-1.5 px-3 rounded-lg text-sm font-medium transition-all duration-150',
              activeTab === 'files'
                ? 'bg-background text-foreground shadow-sm border border-border/50'
                : 'text-muted-foreground hover:text-foreground hover:bg-background/50',
            )}
          >
            Arquivos
          </button>
          <button
            type='button'
            onClick={() => setActiveTab('notes')}
            className={cn(
              'flex-1 py-1.5 px-3 rounded-lg text-sm font-medium transition-all duration-150',
              activeTab === 'notes'
                ? 'bg-background text-foreground shadow-sm border border-border/50'
                : 'text-muted-foreground hover:text-foreground hover:bg-background/50',
            )}
          >
            Notas
          </button>
        </div>

        {/* Search */}
        <div className='shrink-0 px-3 pt-3 pb-2'>
          <SearchInput value={search} onChange={setSearch} />
        </div>

        {/* Content */}
        <div className='flex-1 min-h-0 overflow-y-auto px-3 pb-2'>
          {activeTab === 'files' && (
            <>
              {documentsIsLoading ? (
                <div className='flex items-center justify-center py-10'>
                  <Spinner className='size-5' />
                </div>
              ) : docList.length === 0 ? (
                <div className='flex flex-col items-center justify-center py-8'>
                  <div className='relative mb-4'>
                    <div className='absolute inset-0 flex items-center justify-center'>
                      <div
                        className='absolute w-20 h-20 rounded-full bg-primary/5 animate-pulse'
                        style={{ animationDuration: '3s' }}
                      />
                      <div
                        className='absolute w-14 h-14 rounded-full bg-primary/10 animate-pulse'
                        style={{
                          animationDuration: '2.5s',
                          animationDelay: '0.3s',
                        }}
                      />
                    </div>
                    <div className='relative z-10 flex items-center justify-center w-14 h-14 rounded-full bg-linear-to-br from-primary/20 via-primary/10 to-transparent border border-primary/15'>
                      <File02Icon className='size-6 text-primary/60' />
                    </div>
                  </div>
                  <p className='text-xs font-medium text-foreground/70'>
                    {debouncedSearch ? 'Nenhum resultado' : 'Nenhum arquivo'}
                  </p>
                  <p className='text-[11px] text-muted-foreground mt-0.5'>
                    {debouncedSearch
                      ? 'Tente buscar por outro termo'
                      : 'Envie seu primeiro arquivo abaixo'}
                  </p>
                </div>
              ) : (
                <div className='grid grid-cols-3 gap-2 pt-1'>
                  {docList.map((doc) => {
                    const isSelected = selectedDocuments.some(
                      (d) => d._id === doc._id,
                    );
                    const isProcessing =
                      doc.status === DocumentStatus.PROCESSING;
                    const isFailed = doc.status === DocumentStatus.FAILED;
                    const isUnavailableForSelection = isProcessing || isFailed;
                    const isDeleting = deletingDocumentId === doc._id;
                    const { Icon, bg, text } = getFileAppearance(doc.fileName);
                    const name = doc.fileName.replace(/\.[^/.]+$/, '');
                    return (
                      <FileCard
                        key={doc._id}
                        name={name}
                        isSelected={isSelected}
                        disabled={
                          isDeleting ||
                          (isAtLimit && !isSelected) ||
                          (isUnavailableForSelection && !isSelected)
                        }
                        bg={bg}
                        text={text}
                        Icon={Icon}
                        status={doc.status}
                        isDeleting={isDeleting}
                        shouldConfirmDelete={!isFailed}
                        deleteConfirmTitle='Remover arquivo'
                        deleteConfirmBody={`Tem certeza que deseja remover o documento "${doc.fileName}"? Esta acao nao pode ser desfeita.`}
                        onDelete={() => {
                          setDeletingDocumentId(doc._id);
                          if (
                            selectedDocuments.some((d) => d._id === doc._id)
                          ) {
                            onSelectDocuments(doc);
                          }
                          deleteDocument({ id: doc._id });
                        }}
                        onSelect={() => onSelectDocuments(doc)}
                      />
                    );
                  })}
                </div>
              )}
            </>
          )}

          {activeTab === 'notes' && (
            <>
              {notesIsLoading ? (
                <div className='flex items-center justify-center py-10'>
                  <Spinner className='size-5' />
                </div>
              ) : noteList.length === 0 ? (
                <div className='flex flex-col items-center justify-center py-8'>
                  <div className='relative mb-4'>
                    <div className='absolute inset-0 flex items-center justify-center'>
                      <div
                        className='absolute w-20 h-20 rounded-full bg-amber-500/5 animate-pulse'
                        style={{ animationDuration: '3s' }}
                      />
                      <div
                        className='absolute w-14 h-14 rounded-full bg-amber-500/10 animate-pulse'
                        style={{
                          animationDuration: '2.5s',
                          animationDelay: '0.3s',
                        }}
                      />
                    </div>
                    <div className='relative z-10 flex items-center justify-center w-14 h-14 rounded-full bg-linear-to-br from-amber-500/20 via-amber-500/10 to-transparent border border-amber-500/15'>
                      <NoteIcon className='size-6 text-amber-500/60' />
                    </div>
                  </div>
                  <p className='text-xs font-medium text-foreground/70'>
                    {debouncedSearch ? 'Nenhum resultado' : 'Nenhum resumo'}
                  </p>
                  <p className='text-[11px] text-muted-foreground mt-0.5'>
                    {debouncedSearch
                      ? 'Tente buscar por outro termo'
                      : 'Crie notas para anexá-las aqui'}
                  </p>
                </div>
              ) : (
                <div className='grid grid-cols-3 gap-2 pt-1'>
                  {noteList.map((note) => {
                    const isSelected = selectedNotes.some(
                      (n) => n._id === note._id,
                    );
                    return (
                      <FileCard
                        key={note._id}
                        name={note.title}
                        isSelected={isSelected}
                        disabled={isAtLimit && !isSelected}
                        bg='bg-amber-500/15'
                        text='text-amber-400'
                        Icon={NoteIcon}
                        onSelect={() => onSelectNotes(note)}
                      />
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer */}
        <div className='sticky bottom-0 z-10 shrink-0 px-3 py-2.5 border-t border-border/50 bg-muted/20 flex flex-col gap-2'>
          <div className='flex items-center gap-2'>
            {activeTab === 'files' ? (
              <Button
                type='button'
                size='sm'
                variant='outline'
                leftIcon={<FileUploadIcon className='size-3.5' />}
                className='flex-1 h-8 text-xs flex-row'
                disabled={isAtLimit}
                onClick={() =>
                  uploadFileDialog.show({
                    currentAttachmentsCount: attachments,
                    onDialogClosed: () => {
                      setActiveTab('files');
                      setOpen(true);
                    },
                    onUploadComplete: (uploadedDocuments: Document[]) => {
                      uploadedDocuments.forEach((document) => {
                        if (document.status !== DocumentStatus.READY) {
                          return;
                        }

                        const isAlreadySelected = selectedDocuments.some(
                          (d) => d._id === document._id,
                        );
                        if (!isAlreadySelected) {
                          onSelectDocuments(document);
                        }
                      });
                    },
                  })
                }
              >
                Enviar arquivo
              </Button>
            ) : (
              <p className='flex-1 text-xs text-muted-foreground'>
                Notas criados por você
              </p>
            )}
            {attachments > 0 && (
              <span className='shrink-0 text-xs text-muted-foreground'>
                {attachments}/5
              </span>
            )}
          </div>
          {isAtLimit && (
            <p className='text-[11px] text-amber-500/80 leading-tight'>
              Limite de 5 anexos atingido
            </p>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
};

const FileCard = ({
  name,
  isSelected,
  disabled,
  bg,
  text,
  Icon,
  status,
  isDeleting,
  shouldConfirmDelete,
  deleteConfirmTitle,
  deleteConfirmBody,
  onDelete,
  onSelect,
}: {
  name: string;
  isSelected: boolean;
  disabled?: boolean;
  bg: string;
  text: string;
  Icon: React.ElementType;
  status?: DocumentStatus;
  isDeleting?: boolean;
  shouldConfirmDelete?: boolean;
  deleteConfirmTitle?: string;
  deleteConfirmBody?: string;
  onDelete?: () => void;
  onSelect: () => void;
}) => {
  const isProcessing = status === DocumentStatus.PROCESSING;
  const isFailed = status === DocumentStatus.FAILED;

  return (
    <div
      className={cn(
        'group relative flex flex-col items-center gap-1.5 rounded-lg p-1.5 transition-all duration-150',
        'hover:bg-accent/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        isSelected &&
          'ring-2 ring-primary ring-offset-1 ring-offset-background',
        disabled && 'opacity-35',
        isFailed && 'ring-1 ring-red-400/50',
      )}
    >
      {onDelete &&
        (shouldConfirmDelete ? (
          <ConfirmationDialog
            title={deleteConfirmTitle ?? 'Remover arquivo'}
            body={deleteConfirmBody}
            triggerButton={
              <Button
                type='button'
                size='icon'
                variant='ghost'
                className='absolute right-1 top-1 z-10 h-5 w-5 rounded-full bg-background/90 hover:bg-background'
                onClick={(e) => {
                  e.stopPropagation();
                }}
                disabled={isDeleting}
              >
                {isDeleting ? (
                  <Loading03Icon className='size-3 animate-spin' />
                ) : (
                  <Delete01Icon className='size-3.5 text-destructive' />
                )}
              </Button>
            }
            confirmButton={
              <Button
                type='button'
                variant='destructive'
                onClick={onDelete}
                disabled={isDeleting}
              >
                {isDeleting ? 'Removendo...' : 'Remover'}
              </Button>
            }
          />
        ) : (
          <Button
            type='button'
            size='icon'
            variant='ghost'
            className='absolute right-1 top-1 z-10 h-5 w-5 rounded-full bg-background/90 hover:bg-background'
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onDelete();
            }}
            disabled={isDeleting}
          >
            {isDeleting ? (
              <Loading03Icon className='size-3 animate-spin' />
            ) : (
              <Delete01Icon className='size-3.5 text-destructive' />
            )}
          </Button>
        ))}

      <button
        type='button'
        disabled={disabled}
        onClick={(e) => {
          e.preventDefault();
          onSelect();
        }}
        className='flex w-full flex-col items-center gap-1.5'
      >
        {/* Thumbnail */}
        <div
          className={cn(
            'relative w-full aspect-square rounded-md flex items-center justify-center',
            bg,
          )}
        >
          {isSelected ? (
            <CheckmarkCircle01Icon className='size-6 text-primary' />
          ) : (
            <Icon className={cn('size-6', text)} />
          )}
        </div>
        {isProcessing && (
          <Badge variant='warning' className='px-1.5 py-0.5 text-[9px]'>
            PROCESSANDO
          </Badge>
        )}
        {isFailed && (
          <Badge variant='destructive' className='px-1.5 py-0.5 text-[9px]'>
            FALHOU
          </Badge>
        )}
        {/* Name */}
        <span className='w-full text-center text-[10px] leading-tight text-muted-foreground group-hover:text-foreground line-clamp-2 break-all transition-colors'>
          {name}
        </span>
      </button>
    </div>
  );
};
