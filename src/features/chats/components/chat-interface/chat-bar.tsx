import { Button } from '@/components/ui/button';
import { Form } from '@/components/ui/form';
import { Textarea } from '@/components/ui/form/textarea';
import { useAudioRecording } from '@/hooks/use-audio-recording';
import { ArrowRight01Icon, Cancel01Icon, Mic01Icon } from 'hugeicons-react';
import { z } from 'zod';
import { useState, useEffect } from 'react';
import { AttachmentMenu } from '../attachments/attachment-menu';
import { useGetNote } from '@/features/notes/api/use-get-note';
import { DocumentStatus, type Document, type Note } from '@/types/api';
import { useIsMobile } from '@/hooks/use-mobile';
import { toast } from '@/components/ui/sonner';

const chatMessageSchema = z.object({
  message: z.string().min(1, 'A mensagem não pode estar vazia'),
});

export type ChatMessageInput = z.infer<typeof chatMessageSchema> & {
  notes: Note[];
  documents: Document[];
};
type ChatMessageFormValues = z.infer<typeof chatMessageSchema>;

type ChatBarProps = {
  handleSendMessage: (
    values: ChatMessageInput,
  ) => Promise<'completed' | 'aborted' | 'error'> | void;
  disabled?: boolean;
  isStreaming?: boolean;
  onStopGeneration?: () => void;
  placeholder?: string;
  initialNoteId?: string;
};

export const ChatBar = ({
  handleSendMessage,
  disabled,
  isStreaming = false,
  onStopGeneration,
  placeholder = 'Pergunte alguma coisa ou envie uma mensagem...',
  initialNoteId,
}: ChatBarProps) => {
  const isMobile = useIsMobile();
  const {
    recording,
    transcribing,
    duration,
    formatTime,
    startRecording,
    stopRecording,
    cancelRecording,
  } = useAudioRecording();
  const [selectedNotes, setSelectedNotes] = useState<Note[]>([]);
  const [selectedDocuments, setSelectedDocuments] = useState<Document[]>([]);

  const { data: initialNote } = useGetNote(initialNoteId);

  useEffect(() => {
    if (initialNote && initialNoteId) {
      setSelectedNotes((prev) =>
        prev.some((n) => n._id === initialNote._id)
          ? prev
          : [initialNote, ...prev],
      );
    }
  }, [initialNote, initialNoteId]);

  const handleSelectNotes = (note: Note) => {
    setSelectedNotes((prev) => {
      const exists = prev.some((n) => n._id === note._id);
      if (exists) {
        return prev.filter((n) => n._id !== note._id);
      }
      return [...prev, note];
    });
  };

  const handleSelectDocuments = (document: Document) => {
    setSelectedDocuments((prev) => {
      const exists = prev.some((d) => d._id === document._id);
      if (exists) {
        return prev.filter((d) => d._id !== document._id);
      }
      return [...prev, document];
    });
  };

  return (
    <Form
      onSubmit={async () => Promise.resolve()}
      schema={chatMessageSchema}
      options={{
        defaultValues: {
          message: '',
        },
      }}
    >
      {({ register, watch, setValue, handleSubmit, reset }) => {
        const messageValue = watch('message');

        const submitMessage = async (values: ChatMessageFormValues) => {
          const unavailableDocuments = selectedDocuments.filter(
            (document) =>
              document.status === DocumentStatus.PROCESSING ||
              document.status === DocumentStatus.FAILED ||
              document.status !== DocumentStatus.READY,
          );
          const availableDocuments = selectedDocuments.filter(
            (document) => document.status === DocumentStatus.READY,
          );

          if (unavailableDocuments.length > 0) {
            toast.warning('Alguns arquivos nao estao prontos', {
              description:
                'Somente arquivos processados serao enviados para a IA.',
            });
            setSelectedDocuments(availableDocuments);
          }

          const result = await handleSendMessage({
            message: values.message,
            notes: selectedNotes,
            documents: availableDocuments,
          });

          if (result === 'completed') {
            reset();
            setSelectedNotes([]);
            setSelectedDocuments([]);
          }
        };
        const submitForm = () => handleSubmit(submitMessage)();

        const handleKeyPress = (
          e: React.KeyboardEvent<HTMLTextAreaElement>,
        ) => {
          if (e.key === 'Enter' && !e.shiftKey && messageValue.trim()) {
            e.preventDefault();
            if (isStreaming) {
              return;
            }
            submitForm();
          }
        };

        return (
          <div className='w-full rounded-xl border border-border/60 bg-card shadow-none flex flex-col overflow-hidden'>
            {/* Textarea sempre visível */}
            <Textarea
              registration={register('message')}
              placeholder={placeholder}
              disabled={recording || transcribing || disabled || isStreaming}
              rows={isMobile ? 3 : 2}
              autoResize={false}
              className='border-0 shadow-none bg-transparent dark:bg-transparent dark:border-0 dark:shadow-none dark:backdrop-blur-none resize-none backdrop-blur-none min-h-[6rem] sm:min-h-[5.5rem] max-h-[38vh] overflow-y-auto text-[13px] leading-5 sm:text-base sm:leading-6 placeholder:text-muted-foreground text-foreground hover:bg-transparent hover:border-0 dark:hover:bg-transparent dark:hover:border-0 focus:bg-transparent focus:border-0 focus:shadow-none dark:focus:bg-transparent dark:focus:border-0 dark:focus:shadow-none'
              onKeyDown={handleKeyPress}
            />

            {/* Barra de status de gravação/transcrição */}
            {(recording || transcribing) && (
              <div className='w-full px-4 py-2 border-t border-border/50 bg-muted/50'>
                <div className='flex items-center justify-between'>
                  <div className='flex items-center gap-2'>
                    {transcribing ? (
                      <>
                        <div className='w-2 h-2 bg-blue-500 rounded-full animate-pulse' />
                        <span className='text-xs text-foreground/80 font-medium'>
                          Transcrevendo áudio...
                        </span>
                      </>
                    ) : (
                      <>
                        <div className='w-2 h-2 bg-red-500 rounded-full animate-pulse' />
                        <span className='text-xs text-foreground/80 font-medium'>
                          Gravando
                        </span>
                        <span className='text-xs text-muted-foreground font-mono'>
                          {formatTime(duration)}
                        </span>
                      </>
                    )}
                  </div>

                  {recording && (
                    <div className='flex items-center gap-2'>
                      <Button
                        type='button'
                        size='sm'
                        variant='ghost'
                        onClick={cancelRecording}
                        className='h-8 px-3 hover:bg-red-500/20 text-red-400 hover:text-red-600 transition-colors'
                      >
                        Cancelar
                      </Button>
                      <Button
                        type='button'
                        size='sm'
                        onClick={() => stopRecording(setValue)}
                        className='h-8 px-3 bg-blue-500/20 hover:bg-blue-500/30 text-blue-600 border-0 transition-colors'
                      >
                        Finalizar
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {!recording && !transcribing && (
              <div className='flex items-center justify-between gap-3 px-4 py-2'>
                <div className='flex items-center gap-2'></div>

                <div className='flex items-center gap-2'>
                  {!recording && !transcribing && (
                    <>
                      <Button
                        type='button'
                        size='icon'
                        variant='ghost'
                        onClick={startRecording}
                        className='h-9 w-9 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors'
                      >
                        <Mic01Icon className='size-5' />
                      </Button>

                      <AttachmentMenu
                        selectedNotes={selectedNotes}
                        selectedDocuments={selectedDocuments}
                        onSelectDocuments={handleSelectDocuments}
                        onSelectNotes={handleSelectNotes}
                      />

                      {isStreaming ? (
                        <Button
                          type='button'
                          size='icon'
                          onClick={onStopGeneration}
                          className='h-9 w-9 rounded-lg bg-red-500 hover:bg-red-600 border-0 transition-colors shadow-lg shadow-red-500/20'
                        >
                          <Cancel01Icon className='size-5 text-white' />
                        </Button>
                      ) : (
                        messageValue?.trim() && (
                          <Button
                            type='button'
                            size='icon'
                            onClick={submitForm}
                            className='h-9 w-9 rounded-lg bg-blue-500 hover:bg-blue-600 border-0 transition-colors shadow-lg shadow-blue-500/20'
                          >
                            <ArrowRight01Icon className='size-5 text-white' />
                          </Button>
                        )
                      )}

                      {!isStreaming && !messageValue?.trim() && null}
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
        );
      }}
    </Form>
  );
};
