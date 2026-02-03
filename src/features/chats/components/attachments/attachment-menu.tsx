import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Attachment01Icon,
  DocumentAttachmentIcon,
  CheckmarkCircle01Icon,
  FileUploadIcon,
} from 'hugeicons-react';
import { Button } from '@/components/ui/button';
import { useGetStudentNotes } from '@/features/notes/api/use-get-student-notes';
import { useNoteSearch } from '@/features/notes/components/note-session-panel/use-note-search';
import { SearchInput } from '@/features/notes/components/note-session-panel/search-input';
import { cn } from '@/lib/utils';
import { Spinner } from '@/components/ui/spinner';
import { useModal } from '@ebay/nice-modal-react';
import { UploadFileDialog } from './upload-file-dialog';
import { useGetDocuments } from '@/features/documents/hooks/use-list-documents';
import type { Document, Note } from '@/types/api';

type AttachmentMenuProps = {
  children?: React.ReactNode;
  selectedNotes: Note[];
  selectedDocuments: Document[];
  onSelectDocuments: (document: Document) => void;
  onSelectNotes: (note: Note) => void;
};

export const AttachmentMenu = ({
  children,
  selectedNotes,
  selectedDocuments,
  onSelectDocuments,
  onSelectNotes,
}: AttachmentMenuProps) => {
  const { search, setSearch, debouncedSearch } = useNoteSearch();
  const uploadFileDialog = useModal(UploadFileDialog);

  const { data: notes, isLoading: notesIsLoading } = useGetStudentNotes({
    page: 1,
    filters: debouncedSearch,
  });

  const { data: documents, isLoading: documentsIsLoading } = useGetDocuments({
    page: 1,
    filters: debouncedSearch,
  });

  const attachments = selectedNotes?.length + selectedDocuments?.length;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        {children || (
          <Button
            type='button'
            size='icon'
            variant='ghost'
            className='h-9 w-9 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors'
          >
            <Attachment01Icon className='size-5' />
            {attachments > 0 ? (
              <span className='absolute top-0 right-0 text-xs'>
                {attachments}
              </span>
            ) : null}
          </Button>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent align='end' className='w-66'>
        <DropdownMenuLabel>Anexar arquivo</DropdownMenuLabel>
        <SearchInput value={search} onChange={setSearch} />

        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuLabel>Documentos</DropdownMenuLabel>

          <DropdownMenuItem
            onClick={() =>
              uploadFileDialog.show({
                onUploadComplete: (uploadedDocuments: Document[]) => {
                  uploadedDocuments.forEach((document) =>
                    onSelectDocuments(document),
                  );
                },
              })
            }
          >
            <FileUploadIcon className='size-4' />
            <span>Adicionar arquivo</span>
          </DropdownMenuItem>
          {(documents?.data || []).map((d) => {
            const isSelected = selectedDocuments.some(
              (document) => document._id === d._id,
            );
            return (
              <AttachItem
                id={d._id}
                title={d.fileName}
                isSelected={isSelected}
                onSelect={() => onSelectDocuments(d)}
              />
            );
          })}
        </DropdownMenuGroup>
        <DropdownMenuGroup>
          <DropdownMenuLabel>Anotações</DropdownMenuLabel>
          {(notes?.data || []).map((n) => {
            const isSelected = selectedNotes.some((note) => note._id === n._id);
            return (
              <AttachItem
                id={n._id}
                title={n.title}
                isSelected={isSelected}
                onSelect={() => onSelectNotes(n)}
              />
            );
          })}
        </DropdownMenuGroup>
        {notesIsLoading ||
          (documentsIsLoading && (
            <DropdownMenuItem>
              <Spinner className='size-4 animate-spin' />
              <span>Carregando...</span>
            </DropdownMenuItem>
          ))}
        {(notes?.data || []).length === 0 && !notesIsLoading && (
          <DropdownMenuItem>
            <span>Nenhuma anotação encontrada</span>
          </DropdownMenuItem>
        )}
        {/* <DropdownMenuItem onClick={onSelectImage}>
          <Image01Icon className='size-4' />
          <span>Imagem</span>
        </DropdownMenuItem> */}
        {/* <DropdownMenuItem onClick={onSelectFile}>
          <File01Icon className='size-4' />
          <span>Arquivo</span>
        </DropdownMenuItem> */}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

const AttachItem = ({
  id,
  title,
  isSelected,
  onSelect,
}: {
  id: string;
  title: string;
  isSelected: boolean;
  onSelect: () => void;
}) => {
  return (
    <DropdownMenuItem
      key={id}
      onClick={(e) => {
        e.preventDefault();
        onSelect();
      }}
      className={cn('w-full', isSelected && 'bg-accent')}
    >
      {isSelected ? (
        <CheckmarkCircle01Icon className='size-4' />
      ) : (
        <DocumentAttachmentIcon className='size-4' />
      )}
      <span className='whitespace-nowrap overflow-hidden text-ellipsis'>
        {title}
      </span>
    </DropdownMenuItem>
  );
};
