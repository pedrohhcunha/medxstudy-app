import { AutoFocusPlugin } from "@lexical/react/LexicalAutoFocusPlugin";
import { ContentEditable } from "@lexical/react/LexicalContentEditable";
import { LexicalComposer } from "@lexical/react/LexicalComposer";
import { LexicalErrorBoundary } from "@lexical/react/LexicalErrorBoundary";
import { RichTextPlugin } from "@lexical/react/LexicalRichTextPlugin";
import { HistoryPlugin } from "@lexical/react/LexicalHistoryPlugin";
import { OnChangePlugin } from "@lexical/react/LexicalOnChangePlugin";
import { ListPlugin } from "@lexical/react/LexicalListPlugin";
import { LinkPlugin } from "@lexical/react/LexicalLinkPlugin";
import { TablePlugin } from "@lexical/react/LexicalTablePlugin";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { useEffect, useMemo, useRef } from "react";
import {
  $createParagraphNode,
  $getRoot,
  $getSelection,
  $isRangeSelection,
  FORMAT_TEXT_COMMAND,
  ParagraphNode,
} from "lexical";
import { HeadingNode, QuoteNode, $createHeadingNode } from "@lexical/rich-text";
import { ListItemNode, ListNode } from "@lexical/list";
import { LinkNode, AutoLinkNode } from "@lexical/link";
import { CodeNode, CodeHighlightNode } from "@lexical/code";
import { TableCellNode, TableNode, TableRowNode } from "@lexical/table";
import { $setBlocksType } from "@lexical/selection";
import { TOGGLE_LINK_COMMAND } from "@lexical/link";

import { Button } from "@/components/ui/button";

type EditorProps = {
  value?: string;
  onChange?: (markdown: string) => void;
  placeholder?: string;
};

// Tailwind-powered theme so inline formats render (underline, bold, italic, strike)
const theme = {
  text: {
    bold: "font-bold",
    italic: "italic",
    underline: "underline",
    strikethrough: "line-through",
    code: "rounded bg-muted px-1 py-0.5 font-mono text-[85%]",
  },
  heading: {
    h1: "text-3xl font-bold",
    h2: "text-2xl font-semibold",
    h3: "text-xl font-semibold",
  },
  link: "text-blue-600 underline underline-offset-2 hover:text-blue-700",
} as const;

function onError(error: Error) {
  console.error(error);
}

function Toolbar() {
  const [editor] = useLexicalComposerContext();

  return (
    <div className="flex flex-wrap items-center gap-1 border-b border-border p-2">
      {/* Headings */}
      <Button
        type="button"
        size="sm"
        variant="ghost"
        title="Título (H1)"
        onClick={() =>
          editor.update(() => {
            const selection = $getSelection();
            if ($isRangeSelection(selection)) {
              $setBlocksType(selection, () => $createHeadingNode("h1"));
            }
          })
        }
      >
        Título (H1)
      </Button>
      <Button
        type="button"
        size="sm"
        variant="ghost"
        title="Subtítulo (H2)"
        onClick={() =>
          editor.update(() => {
            const selection = $getSelection();
            if ($isRangeSelection(selection)) {
              $setBlocksType(selection, () => $createHeadingNode("h2"));
            }
          })
        }
      >
        Subtítulo (H2)
      </Button>
      <Button
        type="button"
        size="sm"
        variant="ghost"
        title="Seção (H3)"
        onClick={() =>
          editor.update(() => {
            const selection = $getSelection();
            if ($isRangeSelection(selection)) {
              $setBlocksType(selection, () => $createHeadingNode("h3"));
            }
          })
        }
      >
        Seção (H3)
      </Button>
      <Button
        type="button"
        size="sm"
        variant="ghost"
        title="Normal"
        onClick={() =>
          editor.update(() => {
            const selection = $getSelection();
            if ($isRangeSelection(selection)) {
              $setBlocksType(selection, () => $createParagraphNode());
            }
          })
        }
      >
        Normal (P)
      </Button>

      <Button
        type="button"
        size="sm"
        variant="ghost"
        title="Negrito"
        onClick={() =>
          editor.update(() => {
            const selection = $getSelection();
            if (!$isRangeSelection(selection)) return;
            const text = selection.getTextContent();
            if (!text.trim()) return;
            editor.dispatchCommand(FORMAT_TEXT_COMMAND, "bold");
          })
        }
      >
        <span className="font-bold">B</span>
      </Button>
      <Button
        type="button"
        size="sm"
        variant="ghost"
        title="Itálico"
        onClick={() =>
          editor.update(() => {
            const selection = $getSelection();
            if (!$isRangeSelection(selection)) return;
            const text = selection.getTextContent();
            if (!text.trim()) return;
            editor.dispatchCommand(FORMAT_TEXT_COMMAND, "italic");
          })
        }
      >
        <span className="italic">I</span>
      </Button>
      <Button
        type="button"
        size="sm"
        variant="ghost"
        title="Sublinhado"
        onClick={() =>
          editor.update(() => {
            const selection = $getSelection();
            if (!$isRangeSelection(selection)) return;
            const text = selection.getTextContent();
            if (!text.trim()) return;
            editor.dispatchCommand(FORMAT_TEXT_COMMAND, "underline");
          })
        }
      >
        <span className="underline">U</span>
      </Button>
      <Button
        type="button"
        size="sm"
        variant="ghost"
        title="Tachado"
        onClick={() =>
          editor.update(() => {
            const selection = $getSelection();
            if (!$isRangeSelection(selection)) return;
            const text = selection.getTextContent();
            if (!text.trim()) return;
            editor.dispatchCommand(FORMAT_TEXT_COMMAND, "strikethrough");
          })
        }
      >
        <span className="line-through">S</span>
      </Button>
      <Button
        type="button"
        size="sm"
        variant="ghost"
        title="Inserir link"
        onClick={() => {
          const url = window.prompt("URL do link (ex.: https://exemplo.com)");
          if (!url) return;
          const withProtocol = /^https?:\/\//i.test(url)
            ? url
            : `https://${url}`;
          editor.dispatchCommand(TOGGLE_LINK_COMMAND, withProtocol);
        }}
      >
        Inserir link
      </Button>
      <Button
        type="button"
        size="sm"
        variant="ghost"
        title="Remover link"
        onClick={() => editor.dispatchCommand(TOGGLE_LINK_COMMAND, null)}
      >
        Remover link
      </Button>
    </div>
  );
}

export function Editor({ value, onChange, placeholder }: EditorProps) {
  const lastAppliedMarkdownRef = useRef<string | undefined>(undefined);

  const initialConfig = useMemo(
    () => ({
      namespace: "RichEditor",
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
    []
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
      <div className="rounded-md border border-input bg-background text-foreground">
        <Toolbar />
        <div className="min-h-[320px] px-3 py-2">
          <RichTextPlugin
            contentEditable={
              <ContentEditable
                className="min-h-[320px] outline-none"
                aria-placeholder={placeholder ?? "Digite o conteúdo..."}
                placeholder={() => null}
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
    </LexicalComposer>
  );
}
