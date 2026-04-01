import { useEditor, EditorContent, type Editor } from '@tiptap/react';
import { DOMSerializer } from '@tiptap/pm/model';
import StarterKit from '@tiptap/starter-kit';
import Underline from '@tiptap/extension-underline';
import { TextStyle } from '@tiptap/extension-text-style';
import { Color } from '@tiptap/extension-color';
import Link from '@tiptap/extension-link';
import TextAlign from '@tiptap/extension-text-align';
import Image from '@tiptap/extension-image';
import {
  TextBoldIcon,
  TextItalicIcon,
  TextUnderlineIcon,
  Link01Icon,
  Delete02Icon,
  TextAlignLeftIcon,
  TextAlignCenterIcon,
  TextAlignRightIcon,
  TextAlignJustifyLeftIcon,
  ListViewIcon,
  TaskEdit01Icon,
  PaintBoardIcon,
  Image01Icon,
  Loading03Icon,
} from 'hugeicons-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { toast } from '@/components/ui/sonner';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { uploadApi } from '@/lib/upload';

// Paleta de cores pré-definidas
const COLOR_PALETTE = [
  { name: 'Preto', value: '#000000' },
  { name: 'Cinza Escuro', value: '#4B5563' },
  { name: 'Cinza', value: '#9CA3AF' },
  { name: 'Vermelho', value: '#EF4444' },
  { name: 'Vermelho Escuro', value: '#DC2626' },
  { name: 'Laranja', value: '#F97316' },
  { name: 'Âmbar', value: '#F59E0B' },
  { name: 'Amarelo', value: '#EAB308' },
  { name: 'Lima', value: '#84CC16' },
  { name: 'Verde', value: '#22C55E' },
  { name: 'Verde Escuro', value: '#16A34A' },
  { name: 'Esmeralda', value: '#10B981' },
  { name: 'Ciano', value: '#06B6D4' },
  { name: 'Azul Claro', value: '#3B82F6' },
  { name: 'Azul', value: '#2563EB' },
  { name: 'Índigo', value: '#4F46E5' },
  { name: 'Violeta', value: '#7C3AED' },
  { name: 'Roxo', value: '#9333EA' },
  { name: 'Rosa', value: '#EC4899' },
  { name: 'Rosa Escuro', value: '#DB2777' },
];

export type NoteAutocompleteProps = {
  completion: string;
  isLoading: boolean;
  requestCompletion: (prompt: string, cursorPosition: number) => void;
  clearCompletion: () => void;
  stopCompletion: () => void;
};

type RichTextEditorProps = {
  content: string;
  onChange: (content: string) => void;
  className?: string;
  autocomplete?: NoteAutocompleteProps;
};

const AUTO_COMPLETE_DEBOUNCE_MS = 1500;
const MIN_PROMPT_LENGTH = 15;

function getHtmlCursorOffset(editor: Editor): number {
  const { from } = editor.state.selection;
  const slicedDoc = editor.state.doc.cut(0, from);
  const serializer = DOMSerializer.fromSchema(editor.schema);
  const container = document.createElement('div');
  serializer.serializeFragment(slicedDoc.content, {}, container);
  return container.innerHTML.length;
}

export const RichTextEditor = ({
  content,
  onChange,
  className,
  autocomplete,
}: RichTextEditorProps) => {
  const [colorPickerOpen, setColorPickerOpen] = useState(false);
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [ghostPosition, setGhostPosition] = useState<{
    top: number;
    left: number;
  } | null>(null);
  const editorWrapperRef = useRef<HTMLDivElement>(null);
  const imageInputRef = useRef<HTMLInputElement | null>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const autocompleteRef = useRef(autocomplete);
  const lastCursorPosRef = useRef<number | null>(null);
  autocompleteRef.current = autocomplete;

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3, 4, 5, 6],
        },
      }),
      Underline,
      TextStyle,
      Color,
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: 'text-primary underline cursor-pointer',
        },
      }),
      Image.configure({
        HTMLAttributes: {
          loading: 'lazy',
        },
      }),
      TextAlign.configure({
        types: ['heading', 'paragraph'],
      }),
    ],
    content,
    editorProps: {
      attributes: {
        class: cn(
          'prose prose-sm sm:prose lg:prose-lg xl:prose-xl max-w-none',
          'focus:outline-none min-h-[55vh] sm:min-h-[60vh] px-4 py-5 sm:px-8 sm:py-8 lg:px-14 lg:py-10',
          className,
        ),
      },
    },
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
  });

  useEffect(() => {
    if (editor && content !== editor.getHTML()) {
      editor.commands.setContent(content);
    }
  }, [content, editor]);

  useEffect(() => {
    if (!editor || !autocomplete) return;
    const onUpdate = () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
      lastCursorPosRef.current = editor.state.selection.from;
      debounceRef.current = setTimeout(() => {
        debounceRef.current = null;
        const api = autocompleteRef.current;
        if (!api) return;
        const html = editor.getHTML();
        const textLength = editor.getText().trim().length;
        const cursorPosition = getHtmlCursorOffset(editor);
        if (textLength >= MIN_PROMPT_LENGTH && !api.completion) {
          api.requestCompletion(html, cursorPosition);
        }
      }, AUTO_COMPLETE_DEBOUNCE_MS);
    };
    const onSelectionUpdate = () => {
      const api = autocompleteRef.current;
      if (!api) return;
      const currentPos = editor.state.selection.from;
      if (
        lastCursorPosRef.current !== null &&
        currentPos !== lastCursorPosRef.current
      ) {
        if (api.completion) {
          api.stopCompletion();
          api.clearCompletion();
        }
        if (debounceRef.current) {
          clearTimeout(debounceRef.current);
          debounceRef.current = null;
        }
      }
      lastCursorPosRef.current = currentPos;
    };
    editor.on('update', onUpdate);
    editor.on('selectionUpdate', onSelectionUpdate);
    return () => {
      editor.off('update', onUpdate);
      editor.off('selectionUpdate', onSelectionUpdate);
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
        debounceRef.current = null;
      }
    };
  }, [editor, !!autocomplete]);

  useEffect(() => {
    if (!editor || !autocomplete?.completion || !editorWrapperRef.current) {
      setGhostPosition(null);
      return;
    }
    const updatePosition = () => {
      try {
        const { from } = editor.state.selection;
        const coords = editor.view.coordsAtPos(from);
        const wrapper = editorWrapperRef.current;
        if (!wrapper) return;
        const wrapperRect = wrapper.getBoundingClientRect();
        setGhostPosition({
          left: coords.right - wrapperRect.left + wrapper.scrollLeft,
          top: coords.top - wrapperRect.top + wrapper.scrollTop,
        });
      } catch {
        setGhostPosition(null);
      }
    };
    updatePosition();
    editor.on('selectionUpdate', updatePosition);
    return () => {
      editor.off('selectionUpdate', updatePosition);
    };
  }, [editor, autocomplete?.completion]);

  const handleEditorKeyDown = useCallback(
    (event: React.KeyboardEvent) => {
      if (!autocomplete || !editor) return;
      const { completion, clearCompletion, stopCompletion } = autocomplete;
      if (event.key === 'Tab' && completion) {
        event.preventDefault();
        editor.chain().focus().insertContent(completion).run();
        onChange(editor.getHTML());
        clearCompletion();
      } else if (
        completion &&
        !event.ctrlKey &&
        !event.metaKey &&
        event.key.length === 1
      ) {
        stopCompletion();
        clearCompletion();
      }
    },
    [autocomplete, editor, onChange],
  );

  const setLink = useCallback(() => {
    if (!editor) return;

    const previousUrl = editor.getAttributes('link').href;
    const url = window.prompt('URL', previousUrl);

    if (url === null) return;

    if (url === '') {
      editor.chain().focus().extendMarkRange('link').unsetLink().run();
      return;
    }

    editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run();
  }, [editor]);

  const triggerImageSelect = useCallback(() => {
    imageInputRef.current?.click();
  }, []);

  const handleImageSelected = useCallback(
    async (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      event.currentTarget.value = '';

      if (!file || !editor) return;

      const validation = uploadApi.validateImage(file);
      if (!validation.isValid) {
        toast.error('Erro!', {
          description: validation.error,
        });
        return;
      }

      try {
        setIsUploadingImage(true);
        const uploadedUrl = await uploadApi.uploadFile({ file });

        editor.chain().focus().setImage({ src: uploadedUrl }).run();
        toast.success('Sucesso!', {
          description: 'Imagem enviada com sucesso!',
        });
      } catch (error) {
        console.error('Image upload error:', error);
        toast.error('Erro!', {
          description: 'Erro ao enviar imagem. Tente novamente.',
        });
      } finally {
        setIsUploadingImage(false);
      }
    },
    [editor],
  );

  if (!editor) {
    return null;
  }

  return (
    <div className='flex h-full min-h-0 w-full flex-col border-t'>
      {/* Toolbar */}
      <TooltipProvider delayDuration={300}>
        <div className='relative z-20 shrink-0 border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60'>
          <div className='flex items-center gap-1 overflow-x-auto px-2 py-2 touch-pan-x [&>*]:shrink-0'>
            <input
              ref={imageInputRef}
              type='file'
              accept='image/*'
              className='hidden'
              onChange={handleImageSelected}
            />

            {/* Headings */}
            <div className='flex items-center gap-1'>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    type='button'
                    variant='ghost'
                    size='sm'
                    onClick={() => editor.chain().focus().setParagraph().run()}
                    className={cn(
                      'h-8 px-2',
                      editor.isActive('paragraph') && 'bg-muted',
                    )}
                  >
                    Normal
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Texto normal</p>
                </TooltipContent>
              </Tooltip>

              {[
                { level: 1, label: 'Título 1' },
                { level: 2, label: 'Título 2' },
                { level: 3, label: 'Título 3' },
                { level: 4, label: 'Título 4' },
              ].map(({ level, label }) => (
                <Tooltip key={level}>
                  <TooltipTrigger asChild>
                    <Button
                      type='button'
                      variant='ghost'
                      size='sm'
                      onClick={() =>
                        editor
                          .chain()
                          .focus()
                          .toggleHeading({
                            level: level as 1 | 2 | 3 | 4 | 5 | 6,
                          })
                          .run()
                      }
                      className={cn(
                        'h-8 px-2',
                        editor.isActive('heading', { level }) && 'bg-muted',
                      )}
                    >
                      H{level}
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>{label}</p>
                  </TooltipContent>
                </Tooltip>
              ))}
            </div>

            <Separator orientation='vertical' className='hidden h-6 sm:block' />

            {/* Text Formatting */}
            <div className='flex items-center gap-1'>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    type='button'
                    variant='ghost'
                    size='icon'
                    onClick={() => editor.chain().focus().toggleBold().run()}
                    className={cn(
                      'h-8 w-8',
                      editor.isActive('bold') && 'bg-muted',
                    )}
                  >
                    <TextBoldIcon className='h-4 w-4' />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Negrito (Ctrl+B)</p>
                </TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    type='button'
                    variant='ghost'
                    size='icon'
                    onClick={() => editor.chain().focus().toggleItalic().run()}
                    className={cn(
                      'h-8 w-8',
                      editor.isActive('italic') && 'bg-muted',
                    )}
                  >
                    <TextItalicIcon className='h-4 w-4' />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Itálico (Ctrl+I)</p>
                </TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    type='button'
                    variant='ghost'
                    size='icon'
                    onClick={() =>
                      editor.chain().focus().toggleUnderline().run()
                    }
                    className={cn(
                      'h-8 w-8',
                      editor.isActive('underline') && 'bg-muted',
                    )}
                  >
                    <TextUnderlineIcon className='h-4 w-4' />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Sublinhado (Ctrl+U)</p>
                </TooltipContent>
              </Tooltip>
            </div>

            <Separator orientation='vertical' className='hidden h-6 sm:block' />

            {/* Colors */}
            <div className='flex items-center gap-1'>
              <Popover open={colorPickerOpen} onOpenChange={setColorPickerOpen}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <PopoverTrigger asChild>
                      <Button
                        type='button'
                        variant='ghost'
                        size='icon'
                        className='h-8 w-8 relative'
                      >
                        <PaintBoardIcon className='h-4 w-4' />
                        {editor.getAttributes('textStyle').color && (
                          <div
                            className='absolute bottom-0.5 left-1/2 -translate-x-1/2 w-4 h-1 rounded-full'
                            style={{
                              backgroundColor:
                                editor.getAttributes('textStyle').color,
                            }}
                          />
                        )}
                      </Button>
                    </PopoverTrigger>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Cor do texto</p>
                  </TooltipContent>
                </Tooltip>
                <PopoverContent className='w-64 p-3' align='start'>
                  <div className='space-y-2'>
                    <p className='text-sm font-medium mb-2'>Escolha uma cor</p>
                    <div className='grid grid-cols-5 gap-2'>
                      {COLOR_PALETTE.map((color) => (
                        <Tooltip key={color.value}>
                          <TooltipTrigger asChild>
                            <button
                              type='button'
                              onClick={() => {
                                editor
                                  .chain()
                                  .focus()
                                  .setColor(color.value)
                                  .run();
                                setColorPickerOpen(false);
                              }}
                              className={cn(
                                'w-10 h-10 rounded-md border-2 transition-all hover:scale-110',
                                editor.getAttributes('textStyle').color ===
                                  color.value
                                  ? 'border-foreground ring-2 ring-offset-2 ring-foreground'
                                  : 'border-border hover:border-foreground',
                              )}
                              style={{ backgroundColor: color.value }}
                              aria-label={color.name}
                            />
                          </TooltipTrigger>
                          <TooltipContent side='top'>
                            <p>{color.name}</p>
                          </TooltipContent>
                        </Tooltip>
                      ))}
                    </div>
                    <Button
                      type='button'
                      variant='outline'
                      size='sm'
                      onClick={() => {
                        editor.chain().focus().unsetColor().run();
                        setColorPickerOpen(false);
                      }}
                      className='w-full mt-2'
                    >
                      Remover cor
                    </Button>
                  </div>
                </PopoverContent>
              </Popover>
            </div>

            <Separator orientation='vertical' className='hidden h-6 sm:block' />

            {/* Lists */}
            <div className='flex items-center gap-1'>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    type='button'
                    variant='ghost'
                    size='icon'
                    onClick={() =>
                      editor.chain().focus().toggleBulletList().run()
                    }
                    className={cn(
                      'h-8 w-8',
                      editor.isActive('bulletList') && 'bg-muted',
                    )}
                  >
                    <ListViewIcon className='h-4 w-4' />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Lista com marcadores</p>
                </TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    type='button'
                    variant='ghost'
                    size='icon'
                    onClick={() =>
                      editor.chain().focus().toggleOrderedList().run()
                    }
                    className={cn(
                      'h-8 w-8',
                      editor.isActive('orderedList') && 'bg-muted',
                    )}
                  >
                    <TaskEdit01Icon className='h-4 w-4' />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Lista numerada</p>
                </TooltipContent>
              </Tooltip>
            </div>

            <Separator orientation='vertical' className='hidden h-6 sm:block' />

            {/* Alignment */}
            <div className='flex items-center gap-1'>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    type='button'
                    variant='ghost'
                    size='icon'
                    onClick={() =>
                      editor.chain().focus().setTextAlign('left').run()
                    }
                    className={cn(
                      'h-8 w-8',
                      editor.isActive({ textAlign: 'left' }) && 'bg-muted',
                    )}
                  >
                    <TextAlignLeftIcon className='h-4 w-4' />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Alinhar à esquerda</p>
                </TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    type='button'
                    variant='ghost'
                    size='icon'
                    onClick={() =>
                      editor.chain().focus().setTextAlign('center').run()
                    }
                    className={cn(
                      'h-8 w-8',
                      editor.isActive({ textAlign: 'center' }) && 'bg-muted',
                    )}
                  >
                    <TextAlignCenterIcon className='h-4 w-4' />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Centralizar</p>
                </TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    type='button'
                    variant='ghost'
                    size='icon'
                    onClick={() =>
                      editor.chain().focus().setTextAlign('right').run()
                    }
                    className={cn(
                      'h-8 w-8',
                      editor.isActive({ textAlign: 'right' }) && 'bg-muted',
                    )}
                  >
                    <TextAlignRightIcon className='h-4 w-4' />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Alinhar à direita</p>
                </TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    type='button'
                    variant='ghost'
                    size='icon'
                    onClick={() =>
                      editor.chain().focus().setTextAlign('justify').run()
                    }
                    className={cn(
                      'h-8 w-8',
                      editor.isActive({ textAlign: 'justify' }) && 'bg-muted',
                    )}
                  >
                    <TextAlignJustifyLeftIcon className='h-4 w-4' />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Justificar</p>
                </TooltipContent>
              </Tooltip>
            </div>

            <Separator orientation='vertical' className='hidden h-6 sm:block' />

            {/* Media */}
            <div className='flex items-center gap-1'>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    type='button'
                    variant='ghost'
                    size='icon'
                    onClick={triggerImageSelect}
                    disabled={isUploadingImage}
                    className='h-8 w-8'
                  >
                    {isUploadingImage ? (
                      <Loading03Icon className='h-4 w-4 animate-spin' />
                    ) : (
                      <Image01Icon className='h-4 w-4' />
                    )}
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Inserir imagem</p>
                </TooltipContent>
              </Tooltip>
            </div>

            <Separator orientation='vertical' className='hidden h-6 sm:block' />

            {/* Links */}
            <div className='flex items-center gap-1'>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    type='button'
                    variant='ghost'
                    size='icon'
                    onClick={setLink}
                    className={cn(
                      'h-8 w-8',
                      editor.isActive('link') && 'bg-muted',
                    )}
                  >
                    <Link01Icon className='h-4 w-4' />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Adicionar link</p>
                </TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    type='button'
                    variant='ghost'
                    size='icon'
                    onClick={() => editor.chain().focus().unsetLink().run()}
                    disabled={!editor.isActive('link')}
                    className='h-8 w-8'
                  >
                    <Delete02Icon className='h-4 w-4' />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Remover link</p>
                </TooltipContent>
              </Tooltip>
            </div>
          </div>
        </div>
      </TooltipProvider>

      {/* Editor Content */}
      <div
        ref={editorWrapperRef}
        className='relative flex-1 min-h-0 cursor-text overflow-y-auto overscroll-contain'
        onClick={() => editor.commands.focus()}
        onKeyDown={handleEditorKeyDown}
      >
        <EditorContent editor={editor} className='h-full' />
        {autocomplete?.completion && ghostPosition && (
          <div
            className='pointer-events-none absolute text-muted-foreground/70 prose prose-sm max-w-none'
            style={{
              left: ghostPosition.left,
              top: ghostPosition.top,
            }}
            aria-hidden
            dangerouslySetInnerHTML={{ __html: autocomplete.completion }}
          />
        )}
        {autocomplete?.isLoading && (
          <span
            className='absolute bottom-4 right-4 text-xs text-muted-foreground'
            aria-live='polite'
          >
            Completando…
          </span>
        )}
      </div>
    </div>
  );
};
