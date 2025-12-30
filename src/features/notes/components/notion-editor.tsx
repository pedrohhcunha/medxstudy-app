import { AutoFocusPlugin } from '@lexical/react/LexicalAutoFocusPlugin';
import { ContentEditable } from '@lexical/react/LexicalContentEditable';
import { LexicalComposer } from '@lexical/react/LexicalComposer';
import { LexicalErrorBoundary } from '@lexical/react/LexicalErrorBoundary';
import { RichTextPlugin } from '@lexical/react/LexicalRichTextPlugin';
import { HistoryPlugin } from '@lexical/react/LexicalHistoryPlugin';
import { OnChangePlugin } from '@lexical/react/LexicalOnChangePlugin';
import { ListPlugin } from '@lexical/react/LexicalListPlugin';
import { LinkPlugin } from '@lexical/react/LexicalLinkPlugin';
import { TablePlugin } from '@lexical/react/LexicalTablePlugin';
import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import { useEffect, useMemo, useRef } from 'react';
import {
  $createParagraphNode,
  $getRoot,
  $getSelection,
  $isRangeSelection,
  FORMAT_TEXT_COMMAND,
  ParagraphNode,
} from 'lexical';
import { HeadingNode, QuoteNode, $createHeadingNode } from '@lexical/rich-text';
import { ListItemNode, ListNode } from '@lexical/list';
import { LinkNode, AutoLinkNode } from '@lexical/link';
import { CodeNode, CodeHighlightNode } from '@lexical/code';
import { TableCellNode, TableNode, TableRowNode } from '@lexical/table';
import { $setBlocksType } from '@lexical/selection';
import { TOGGLE_LINK_COMMAND } from '@lexical/link';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import {
  Heading01Icon,
  Heading02Icon,
  Heading03Icon,
  Link01Icon,
  TextBoldIcon,
  TextItalicIcon,
  TextStrikethroughIcon,
  TextUnderlineIcon,
  TypeCursorIcon,
} from 'hugeicons-react';

type NotionEditorProps = {
  value?: string;
  onChange?: (markdown: string) => void;
  placeholder?: string;
};

const theme = {
  text: {
    bold: 'font-bold',
    italic: 'italic',
    underline: 'underline',
    strikethrough: 'line-through',
    code: 'rounded bg-muted px-1.5 py-0.5 font-mono text-[90%]',
  },
  heading: {
    h1: 'text-4xl font-bold mb-4 mt-8',
    h2: 'text-3xl font-semibold mb-3 mt-6',
    h3: 'text-2xl font-medium mb-2 mt-4',
  },
  paragraph: 'text-base leading-relaxed mb-3',
  link: 'text-blue-600 underline underline-offset-2 hover:text-blue-700 cursor-pointer',
  list: {
    ul: 'list-disc list-inside mb-3',
    ol: 'list-decimal list-inside mb-3',
  },
} as const;

function onError(error: Error) {
  console.error(error);
}

function Toolbar() {
  const [editor] = useLexicalComposerContext();

  const formatButton = (
    Icon: any,
    title: string,
    onClick: () => void,
    size: 'icon' | 'sm' = 'icon',
  ) => (
    <Button
      type='button'
      size={size}
      variant='ghost'
      title={title}
      onClick={onClick}
      className='h-9 w-9'
    >
      <Icon className='h-4 w-4' />
    </Button>
  );

  return (
    <div className='flex items-center gap-1 border-b border-border/50 px-4 py-2 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60'>
      {formatButton(Heading01Icon, 'Título grande (H1)', () =>
        editor.update(() => {
          const selection = $getSelection();
          if ($isRangeSelection(selection)) {
            $setBlocksType(selection, () => $createHeadingNode('h1'));
          }
        }),
      )}
      {formatButton(Heading02Icon, 'Título médio (H2)', () =>
        editor.update(() => {
          const selection = $getSelection();
          if ($isRangeSelection(selection)) {
            $setBlocksType(selection, () => $createHeadingNode('h2'));
          }
        }),
      )}
      {formatButton(Heading03Icon, 'Título pequeno (H3)', () =>
        editor.update(() => {
          const selection = $getSelection();
          if ($isRangeSelection(selection)) {
            $setBlocksType(selection, () => $createHeadingNode('h3'));
          }
        }),
      )}
      {formatButton(TypeCursorIcon, 'Texto normal', () =>
        editor.update(() => {
          const selection = $getSelection();
          if ($isRangeSelection(selection)) {
            $setBlocksType(selection, () => $createParagraphNode());
          }
        }),
      )}

      <Separator orientation='vertical' className='mx-2 h-6' />

      {formatButton(TextBoldIcon, 'Negrito', () =>
        editor.update(() => {
          const selection = $getSelection();
          if (!$isRangeSelection(selection)) return;
          const text = selection.getTextContent();
          if (!text.trim()) return;
          editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'bold');
        }),
      )}
      {formatButton(TextItalicIcon, 'Itálico', () =>
        editor.update(() => {
          const selection = $getSelection();
          if (!$isRangeSelection(selection)) return;
          const text = selection.getTextContent();
          if (!text.trim()) return;
          editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'italic');
        }),
      )}
      {formatButton(TextUnderlineIcon, 'Sublinhado', () =>
        editor.update(() => {
          const selection = $getSelection();
          if (!$isRangeSelection(selection)) return;
          const text = selection.getTextContent();
          if (!text.trim()) return;
          editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'underline');
        }),
      )}
      {formatButton(TextStrikethroughIcon, 'Tachado', () =>
        editor.update(() => {
          const selection = $getSelection();
          if (!$isRangeSelection(selection)) return;
          const text = selection.getTextContent();
          if (!text.trim()) return;
          editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'strikethrough');
        }),
      )}

      <Separator orientation='vertical' className='mx-2 h-6' />

      {formatButton(Link01Icon, 'Inserir link', () => {
        const url = window.prompt('URL do link (ex.: https://exemplo.com)');
        if (!url) return;
        const withProtocol = /^https?:\/\//i.test(url) ? url : `https://${url}`;
        editor.dispatchCommand(TOGGLE_LINK_COMMAND, withProtocol);
      })}
    </div>
  );
}

export function NotionEditor({
  value,
  onChange,
  placeholder,
}: NotionEditorProps) {
  const lastAppliedMarkdownRef = useRef<string | undefined>(undefined);

  const initialConfig = useMemo(
    () => ({
      namespace: 'NotionEditor',
      theme,
      onError,
      nodes: [
        HeadingNode,
        ListNode,
        ListItemNode,
        QuoteNode,
        CodeNode,
        CodeHighlightNode,
        LinkNode,
        TableNode,
        TableCellNode,
        TableRowNode,
        ParagraphNode,
        AutoLinkNode,
      ],
    }),
    [],
  );

  function handleChange() {
    if (!onChange) return;
    try {
      const root = $getRoot();
      const markdown = root.getTextContent();
      lastAppliedMarkdownRef.current = markdown;
      onChange(markdown);
    } catch {
      // ignore conversion errors in onChange
    }
  }

  function PrepopulateFromMarkdown({ markdown }: { markdown?: string }) {
    const [editor] = useLexicalComposerContext();

    useEffect(() => {
      if (markdown === undefined) return;
      if (markdown === lastAppliedMarkdownRef.current) return;

      editor.update(() => {
        try {
          const root = $getRoot();
          root.clear();

          const lines = markdown.split('\n');

          for (let i = 0; i < lines.length; i++) {
            const line = lines[i];
            const para = $createParagraphNode();
            root.append(para);

            para.selectStart();
            const selection = $getSelection();
            if ($isRangeSelection(selection)) {
              selection.insertText(line);
            }
          }
        } catch (e) {
          console.error('Error populating markdown:', e);
          const root = $getRoot();
          root.clear();
          root.append($createParagraphNode());
        }
      });
    }, [editor, markdown]);

    return null;
  }

  return (
    <LexicalComposer initialConfig={initialConfig}>
      <div className='flex flex-col h-full bg-background'>
        <Toolbar />
        <div className='flex-1 overflow-y-auto'>
          <div className='max-w-4xl mx-auto px-12 py-16'>
            <RichTextPlugin
              contentEditable={
                <ContentEditable
                  className='min-h-[600px] outline-none prose prose-slate dark:prose-invert max-w-none
                    focus:outline-none
                    [&_h1]:text-4xl [&_h1]:font-bold [&_h1]:mb-4 [&_h1]:mt-8
                    [&_h2]:text-3xl [&_h2]:font-semibold [&_h2]:mb-3 [&_h2]:mt-6
                    [&_h3]:text-2xl [&_h3]:font-medium [&_h3]:mb-2 [&_h3]:mt-4
                    [&_p]:text-base [&_p]:leading-relaxed [&_p]:mb-3
                    [&_ul]:list-disc [&_ul]:list-inside [&_ul]:mb-3
                    [&_ol]:list-decimal [&_ol]:list-inside [&_ol]:mb-3
                    [&_a]:text-blue-600 [&_a]:underline [&_a]:underline-offset-2 hover:[&_a]:text-blue-700'
                  aria-placeholder={placeholder ?? 'Digite algo...'}
                  placeholder={
                    <div className='absolute top-16 left-12 text-muted-foreground pointer-events-none'>
                      {placeholder ?? 'Digite algo...'}
                    </div>
                  }
                />
              }
              ErrorBoundary={LexicalErrorBoundary}
            />
            <HistoryPlugin />
            <ListPlugin />
            <LinkPlugin />
            <TablePlugin />
            <OnChangePlugin
              onChange={(editorState) => {
                editorState.read(handleChange);
              }}
            />
            <AutoFocusPlugin />
            <PrepopulateFromMarkdown markdown={value} />
          </div>
        </div>
      </div>
    </LexicalComposer>
  );
}
