import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Tick02Icon, Copy01Icon } from 'hugeicons-react';
import { toast } from '@/components/ui/sonner';
import { MessageRole, type Message } from '@/types/api';
import { MarkdownRenderer } from './markdown-renderer';

type MessageBubbleProps = Message;

export const MessageBubble = ({ content, role, _id }: MessageBubbleProps) => {
  const [copied, setCopied] = useState(false);
  const isUser = role === MessageRole.User;
  const isAssistant = role === MessageRole.Assistant;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Erro ao copiar mensagem:', err);
      toast.error('Erro ao copiar mensagem');
    }
  };

  return (
    <div
      key={_id}
      className={`flex gap-4 ${isUser ? 'justify-end' : 'justify-start'}`}
    >
      <div className={`flex gap-3 max-w-[75%]`}>
        <div className='flex flex-col gap-2 flex-1'>
          <MessageContent
            content={content}
            isUser={isUser}
            isAssistant={isAssistant}
          />
          {isAssistant && (
            <MessageActions copied={copied} onCopy={handleCopy} />
          )}
        </div>
      </div>
    </div>
  );
};

type MessageContentProps = {
  content: string;
  isUser: boolean;
  isAssistant: boolean;
};

const MessageContent = ({
  content,
  isUser,
  isAssistant,
}: MessageContentProps) => {
  return (
    <div
      className={`rounded-2xl mb-10 px-4 py-3 backdrop-blur-sm ${
        isUser
          ? 'bg-muted/50 text-foreground shadow-lg border border-border/50'
          : 'bg-white/5 text-foreground shadow-lg border border-border/50'
      }`}
    >
      {isAssistant ? (
        <MarkdownRenderer content={content} className='text-[15px]' />
      ) : (
        <p className='text-[15px] leading-relaxed whitespace-pre-wrap'>
          {content}
        </p>
      )}
    </div>
  );
};

type MessageActionsProps = {
  copied: boolean;
  onCopy: () => void;
};

const MessageActions = ({ copied, onCopy }: MessageActionsProps) => {
  return (
    <div className='flex items-center gap-1 px-1'>
      <Button
        variant='ghost'
        size='icon'
        onClick={onCopy}
        className='h-7 w-7 text-muted-foreground hover:text-foreground hover:bg-white/10 transition-colors rounded-lg'
        title={copied ? 'Copiado!' : 'Copiar mensagem'}
      >
        {copied ? (
          <Tick02Icon className='h-3.5 w-3.5 text-green-500' />
        ) : (
          <Copy01Icon className='h-3.5 w-3.5' />
        )}
      </Button>
    </div>
  );
};

type StreamingMessageProps = {
  content: string;
};

export const StreamingMessage = ({ content }: StreamingMessageProps) => (
  <div className='flex gap-4 justify-start'>
    <div className='flex gap-3 max-w-[75%]'>
      <div className='flex flex-col gap-2 flex-1'>
        <div className='rounded-2xl mb-10 px-4 py-3 backdrop-blur-sm bg-white/5 text-foreground shadow-lg border border-white/5'>
          {content ? (
            <MarkdownRenderer content={content} className='text-[15px]' />
          ) : (
            <div className='flex items-center gap-2'>
              <div className='flex gap-1'>
                <span
                  className='w-2 h-2 bg-foreground/40 rounded-full animate-bounce'
                  style={{ animationDelay: '0ms' }}
                />
                <span
                  className='w-2 h-2 bg-foreground/40 rounded-full animate-bounce'
                  style={{ animationDelay: '150ms' }}
                />
                <span
                  className='w-2 h-2 bg-foreground/40 rounded-full animate-bounce'
                  style={{ animationDelay: '300ms' }}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  </div>
);
