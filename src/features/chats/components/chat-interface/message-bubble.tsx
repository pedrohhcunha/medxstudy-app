import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router';
import { useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import {
  Tick02Icon,
  Copy01Icon,
  Cancel01Icon,
  Edit03Icon,
  ArrowRight01Icon,
} from 'hugeicons-react';
import { toast } from '@/components/ui/sonner';
import { MessageRole, type Message } from '@/types/api';
import { MarkdownRenderer } from './markdown-renderer';
import { cn } from '@/lib/utils';
import { ReloadAiResponse } from './reload-ai-response';
import { AttachmentsSlider } from '../attachments/attachments-slider';

type MessageBubbleProps = Message & {
  layout?: 'page' | 'floating';
  onEditMessage?: (id: string, content: string) => void;
  reloadMessage: (id: string, details: string) => void;
  sendMessage?: (input: {
    message: string;
    notes: any[];
    documents: any[];
  }) => void;
  isLast?: boolean;
};

export const MessageBubble = ({
  content,
  role,
  _id,
  layout = 'page',
  onEditMessage,
  reloadMessage,
  sendMessage,
  isLast,
  documentIds = [],
  noteIds = [],
  pageRedirect,
  suggestedActions = [],
  suggestedReplies = [],
}: MessageBubbleProps) => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [isEditing, setIsEditing] = useState(false);
  const isUser = role === MessageRole.User;
  const isAssistant = role === MessageRole.Assistant;
  const hasAttachments = documentIds.length + noteIds.length > 0;
  const maxWidthClass =
    layout === 'floating'
      ? 'max-w-full sm:max-w-[85%]'
      : 'max-w-full sm:max-w-[75%]';
  const rowClass =
    layout === 'floating' ? 'w-full min-w-0' : 'w-full min-w-0 max-w-full';

  const dedupedSuggestedActions = useMemo(
    () =>
      suggestedActions.filter(
        (action) => !pageRedirect || action.path !== pageRedirect.path,
      ),
    [suggestedActions, pageRedirect],
  );

  return (
    <div
      key={_id}
      className={`flex gap-4 ${rowClass} ${isUser ? 'justify-end' : 'justify-start'}`}
    >
      <div
        className={cn(
          'flex gap-3 min-w-0',
          maxWidthClass,
          isEditing && 'w-full',
        )}
      >
        <div className='flex flex-col gap-2 flex-1 min-w-0'>
          {hasAttachments && (
            <AttachmentsSlider documents={documentIds} notes={noteIds} />
          )}
          <MessageContent
            id={_id}
            content={content}
            isUser={isUser}
            isAssistant={isAssistant}
            isEditing={isEditing}
            setIsEditing={setIsEditing}
            onEditMessage={onEditMessage}
          />
          {isAssistant && pageRedirect && (
            <div className='flex justify-start'>
              <div className='inline-flex w-fit max-w-full shrink-0 items-center gap-2 rounded-xl border border-border/50 bg-muted/60 p-2 text-sm'>
                <span className='sr-only text-xs'>
                  A IA sugeriu ir para: {pageRedirect.label}
                </span>
                <Button
                  variant='secondary'
                  size='sm'
                  className='h-8 gap-1.5 text-xs font-medium'
                  onClick={() => {
                    queryClient.invalidateQueries({
                      queryKey: ['student-notes'],
                    });
                    navigate(pageRedirect.path);
                  }}
                >
                  <span className='flex items-center gap-1 text-xs'>
                    Ir para {pageRedirect.label}
                    <ArrowRight01Icon className='h-3.5 w-3.5' />
                  </span>
                </Button>
              </div>
            </div>
          )}
          {isAssistant && dedupedSuggestedActions.length > 0 && (
            <div className='flex flex-col gap-2 justify-start mt-1'>
              {dedupedSuggestedActions.map((action, idx) => (
                <div
                  key={idx}
                  className='inline-flex w-fit max-w-full shrink-0 items-center gap-2 rounded-xl border border-border/50 bg-muted/60 p-2 text-sm'
                >
                  <Button
                    variant='secondary'
                    size='sm'
                    className='h-8 gap-1.5 text-xs font-medium'
                    onClick={() => {
                      queryClient.invalidateQueries({
                        queryKey: ['student-notes'],
                      });
                      navigate(action.path);
                    }}
                  >
                    <span className='flex items-center gap-1 text-xs'>
                      {action.label}
                      <ArrowRight01Icon className='h-3.5 w-3.5' />
                    </span>
                  </Button>
                </div>
              ))}
            </div>
          )}
          {isAssistant && isLast && suggestedReplies?.length > 0 && (
            <div className='flex flex-wrap gap-2 justify-start mt-2'>
              {suggestedReplies.map((reply, idx) => (
                <Button
                  key={idx}
                  variant='outline'
                  size='sm'
                  className='text-xs rounded-full px-4 h-8 bg-background border-border/50 hover:bg-muted font-normal'
                  onClick={() =>
                    sendMessage?.({ message: reply, notes: [], documents: [] })
                  }
                >
                  {reply}
                </Button>
              ))}
            </div>
          )}
          {isAssistant && (
            <AiMessageActions
              content={content}
              id={_id}
              reloadMessage={reloadMessage}
            />
          )}
          {isUser && (
            <UserMessageActions
              isEditing={isEditing}
              setIsEditing={setIsEditing}
            />
          )}
        </div>
      </div>
    </div>
  );
};

type MessageContentProps = {
  id: string;
  content: string;
  isUser: boolean;
  isAssistant: boolean;
  isEditing: boolean;
  setIsEditing: (isEditing: boolean) => void;
  onEditMessage?: (id: string, content: string) => void;
};

const MessageContent = ({
  id,
  content,
  isUser,
  isAssistant,
  isEditing,
  setIsEditing,
  onEditMessage,
}: MessageContentProps) => {
  const [editedContent, setEditedContent] = useState(content);

  useEffect(() => {
    setEditedContent(content);
  }, [content]);

  const handleSaveEdit = () => {
    if (onEditMessage) {
      onEditMessage(id, editedContent);
    }
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setEditedContent(content);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div className='rounded-2xl w-full max-w-full min-w-0 mb-3 px-4 py-3 backdrop-blur-sm bg-muted/50 text-foreground shadow-lg border border-border/50'>
        <textarea
          value={editedContent}
          onChange={(e) => setEditedContent(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSaveEdit();
            }
            if (e.key === 'Escape') handleCancelEdit();
          }}
          className={cn(
            'min-h-[80px] w-full max-w-full text-[15px] resize-none border-0 bg-transparent p-0',
            'focus:outline-none focus:ring-0',
          )}
          autoFocus
        />
        <div className='flex items-center gap-1 mt-2 justify-end'>
          <Button
            variant='ghost'
            size='sm'
            onClick={handleCancelEdit}
            className='h-7 text-muted-foreground hover:text-foreground'
          >
            <span className='flex flex-row items-center gap-1'>
              Cancelar
              <Cancel01Icon className='h-3.5 w-3.5 mr-1' />
            </span>
          </Button>
          <Button
            variant='ghost'
            size='sm'
            onClick={handleSaveEdit}
            className='h-7 text-muted-foreground hover:text-foreground'
          >
            <span className='flex flex-row items-center gap-1'>
              Enviar
              <Tick02Icon className='h-3.5 w-3.5 mr-1' />
            </span>
          </Button>
        </div>
      </div>
    );
  }
  return (
    <div
      className={`rounded-2xl px-4 py-3 backdrop-blur-sm ${
        isUser
          ? 'bg-muted/50 text-foreground shadow-lg border border-border/50'
          : 'bg-white/5 text-foreground shadow-lg border border-border/50'
      } max-w-full min-w-0 overflow-hidden`}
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

type AiMessageActionsProps = {
  content: string;
  id: string;
  reloadMessage: (id: string, details: string) => void;
};

const AiMessageActions = ({
  content,
  id,
  reloadMessage,
}: AiMessageActionsProps) => {
  const [copied, setCopied] = useState(false);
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
    <div className='flex items-center gap-1 px-1'>
      <Button
        variant='ghost'
        size='icon'
        onClick={handleCopy}
        className='h-7 w-7 text-muted-foreground hover:text-foreground hover:bg-white/10 transition-colors rounded-lg'
        title={copied ? 'Copiado!' : 'Copiar mensagem'}
      >
        {copied ? (
          <Tick02Icon className='h-3.5 w-3.5 text-green-500' />
        ) : (
          <Copy01Icon className='h-3.5 w-3.5' />
        )}
      </Button>
      <ReloadAiResponse id={id} reloadMessage={reloadMessage} />
    </div>
  );
};

type UserMessageActionsProps = {
  isEditing: boolean;
  setIsEditing: (isEditing: boolean) => void;
};

const UserMessageActions = ({
  isEditing,
  setIsEditing,
}: UserMessageActionsProps) => {
  if (isEditing) return null;
  return (
    <div className='flex items-center gap-1 px-1 justify-end'>
      <Button
        variant='ghost'
        size='icon'
        onClick={() => setIsEditing(true)}
        className='h-7 w-7 text-muted-foreground hover:text-foreground hover:bg-white/10 transition-colors rounded-lg'
        title='Editar mensagem'
      >
        <Edit03Icon className='h-3.5 w-3.5' />
      </Button>
    </div>
  );
};

type StreamingMessageProps = {
  content?: string;
};

export const StreamingMessage = ({ content }: StreamingMessageProps) => (
  <div className='flex w-full min-w-0 max-w-full gap-4 justify-start'>
    <div className='flex min-w-0 max-w-full gap-3 sm:max-w-[75%]'>
      <div className='flex min-w-0 flex-1 flex-col gap-2'>
        <div className='rounded-2xl px-4 py-3 backdrop-blur-sm bg-white/5 text-foreground shadow-lg border border-white/5'>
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
        {content && (
          <div className='flex items-center gap-1 px-1 mb-3'>
            <span
              className='w-1.5 h-1.5 rounded-full bg-primary/60 animate-pulse'
              style={{ animationDelay: '0ms' }}
            />
            <span
              className='w-1.5 h-1.5 rounded-full bg-primary/60 animate-pulse'
              style={{ animationDelay: '300ms' }}
            />
            <span
              className='w-1.5 h-1.5 rounded-full bg-primary/60 animate-pulse'
              style={{ animationDelay: '600ms' }}
            />
          </div>
        )}
      </div>
    </div>
  </div>
);
