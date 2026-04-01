import ReactMarkdown from 'react-markdown';
import rehypeHighlight from 'rehype-highlight';
import remarkGfm from 'remark-gfm';

type MarkdownRendererProps = {
  content: string;
  className?: string;
};

export const MarkdownRenderer = ({
  content,
  className = '',
}: MarkdownRendererProps) => {
  const components = {
    // Headings
    h1: ({ node, ...props }: any) => (
      <h1
        className='text-xl font-semibold mt-4 mb-2 first:mt-0 text-foreground'
        {...props}
      />
    ),
    h2: ({ node, ...props }: any) => (
      <h2
        className='text-lg font-semibold mt-4 mb-2 first:mt-0 text-foreground'
        {...props}
      />
    ),
    h3: ({ node, ...props }: any) => (
      <h3
        className='text-base font-semibold mt-3 mb-2 first:mt-0 text-foreground'
        {...props}
      />
    ),
    h4: ({ node, ...props }: any) => (
      <h4
        className='text-sm font-semibold mt-3 mb-1.5 first:mt-0 text-foreground'
        {...props}
      />
    ),
    h5: ({ node, ...props }: any) => (
      <h5
        className='text-sm font-medium mt-2 mb-1.5 first:mt-0 text-foreground'
        {...props}
      />
    ),
    h6: ({ node, ...props }: any) => (
      <h6
        className='text-xs font-medium mt-2 mb-1 first:mt-0 text-foreground'
        {...props}
      />
    ),
    // Paragraphs
    p: ({ node, ...props }: any) => (
      <p
        className='min-w-0 max-w-full text-sm leading-relaxed mb-2 last:mb-0 break-words'
        {...props}
      />
    ),
    // Lists
    ul: ({ node, ...props }: any) => (
      <ul
        className='min-w-0 max-w-full list-disc list-inside mb-2 space-y-1 ml-2 break-words'
        {...props}
      />
    ),
    ol: ({ node, ...props }: any) => (
      <ol
        className='min-w-0 max-w-full list-decimal list-inside mb-2 space-y-1 ml-2 break-words'
        {...props}
      />
    ),
    li: ({ node, ...props }: any) => (
      <li
        className='min-w-0 max-w-full text-sm leading-relaxed break-words'
        {...props}
      />
    ),
    // Links
    a: ({ node, ...props }: any) => (
      <a
        className='text-primary underline hover:text-primary/80 transition-colors break-words'
        target='_blank'
        rel='noopener noreferrer'
        {...props}
      />
    ),
    // Code blocks
    code: ({ node, inline, className, children, ...props }: any) => {
      return !inline ? (
        <code
          className={`block rounded-md p-3 my-2 overflow-x-auto text-xs bg-muted/50 border border-border font-mono ${
            className || ''
          }`}
          {...props}
        >
          {children}
        </code>
      ) : (
        <code
          className='px-1.5 py-0.5 rounded bg-muted/50 text-xs font-mono border border-border'
          {...props}
        >
          {children}
        </code>
      );
    },
    pre: ({ node, ...props }: any) => (
      <pre className='my-2 overflow-x-auto rounded-md' {...props} />
    ),
    // Blockquotes
    blockquote: ({ node, ...props }: any) => (
      <blockquote
        className='border-l-4 border-muted-foreground/30 pl-4 my-2 italic text-muted-foreground'
        {...props}
      />
    ),
    // Tables
    table: ({ node, ...props }: any) => (
      <div className='markdown-table my-3 w-full max-w-full overflow-x-auto overscroll-x-contain rounded-md border border-border'>
        <table className='min-w-max border-collapse text-sm' {...props} />
      </div>
    ),
    thead: ({ node, ...props }: any) => (
      <thead className='bg-muted/50' {...props} />
    ),
    tbody: ({ node, ...props }: any) => <tbody {...props} />,
    tr: ({ node, ...props }: any) => (
      <tr
        className='border-b border-border hover:bg-muted/30 transition-colors'
        {...props}
      />
    ),
    th: ({ node, ...props }: any) => (
      <th
        className='px-3 py-2 text-left text-xs font-semibold text-foreground border-r border-border last:border-r-0 whitespace-normal break-words align-top'
        {...props}
      />
    ),
    td: ({ node, ...props }: any) => (
      <td
        className='px-3 py-2 text-sm border-r border-border last:border-r-0 whitespace-normal break-words align-top'
        {...props}
      />
    ),
    // Horizontal rule
    hr: ({ node, ...props }: any) => (
      <hr className='my-4 border-t border-border' {...props} />
    ),
    // Strong and emphasis
    strong: ({ node, ...props }: any) => (
      <strong className='font-semibold' {...props} />
    ),
    em: ({ node, ...props }: any) => <em className='italic' {...props} />,
  } as any;

  return (
    <div
      className={`markdown-content prose prose-sm min-w-0 max-w-full overflow-x-hidden ${className}`}
    >
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHighlight]}
        components={components}
      >
        {content}
      </ReactMarkdown>
      <style>{`
        .markdown-content pre code.hljs {
          display: block;
          padding: 0;
          background: transparent;
          border: none;
        }
        .markdown-content pre {
          background: hsl(var(--muted) / 0.5);
          border: 1px solid hsl(var(--border));
        }
        .markdown-content code.hljs {
          padding: 0.75rem;
        }
        .markdown-content .hljs {
          background: transparent;
          color: inherit;
        }
        .dark .markdown-content .hljs {
          background: transparent;
        }
        .markdown-content .markdown-table {
          -webkit-overflow-scrolling: touch;
          scrollbar-width: thin;
        }
      `}</style>
    </div>
  );
};
