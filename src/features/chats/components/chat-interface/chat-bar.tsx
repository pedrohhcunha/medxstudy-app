import { Button } from '@/components/ui/button';
import { Form } from '@/components/ui/form';
import { Textarea } from '@/components/ui/form/textarea';
import { useAudioRecording } from '@/hooks/use-audio-recording';
import { ArrowRight01Icon, Mic01Icon } from 'hugeicons-react';
import { z } from 'zod';
import { useState } from 'react';
import { AttachmentMenu } from '../attachments/attachment-menu';
import { ChatModeBadge } from './chat-module-badge';
import { ChatMode, type Document, type Note } from '@/types/api';
import { useChatStore } from '../../stores/chat-store';

const chatMessageSchema = z.object({
  message: z.string().min(1, 'A mensagem não pode estar vazia'),
});

export type ChatMessageInput = z.infer<typeof chatMessageSchema> & {
  notes: Note[];
  documents: Document[];
};

type ChatBarProps = {
  handleSendMessage: (values: ChatMessageInput) => void;
  disabled?: boolean;
  setChatMode: (mode: ChatMode) => void;
};

export const ChatBar = ({
  handleSendMessage,
  disabled,
  setChatMode,
}: ChatBarProps) => {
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
  const { chatMode } = useChatStore();

  const handleSelectNotes = (note: Note) => {
    if (selectedNotes.includes(note)) {
      setSelectedNotes((prev) => prev.filter((p) => p != note));
    } else {
      setSelectedNotes((prev) => [...prev, note]);
    }
  };

  const handleSelectDocuments = (document: Document) => {
    if (selectedDocuments.includes(document)) {
      setSelectedDocuments((prev) => prev.filter((p) => p != document));
    } else {
      setSelectedDocuments((prev) => [...prev, document]);
    }
  };

  return (
    <Form
      onSubmit={async (values: ChatMessageInput) => {
        handleSendMessage(values);
        return Promise.resolve();
      }}
      schema={chatMessageSchema}
      options={{
        defaultValues: {
          message: '',
        },
      }}
    >
      {({ register, watch, setValue, handleSubmit, reset }) => {
        const messageValue = watch('message');

        const onSubmit = async (values: ChatMessageInput) => {
          reset(); // Limpa imediatamente
          await handleSendMessage({
            message: values.message,
            notes: selectedNotes,
            documents: selectedDocuments,
          });
        };

        const handleKeyPress = (
          e: React.KeyboardEvent<HTMLTextAreaElement>,
        ) => {
          if (e.key === 'Enter' && !e.shiftKey && messageValue.trim()) {
            e.preventDefault();
            handleSubmit(onSubmit)();
          }
        };

        return (
          <div
            className='w-full rounded-lg border border-border/50 flex flex-col overflow-hidden'
            style={{
              background:
                'linear-gradient(0deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 88.89%)',
              backdropFilter: 'blur(20px)',
              boxShadow:
                '0px 10px 10px 0px #0000001A, 0px 4px 4px 0px #0000000D, 0px 1px 0px 0px #0000000D',
            }}
          >
            {/* Textarea sempre visível */}
            <Textarea
              registration={register('message')}
              placeholder='Pergunte alguma coisa ou envie uma mensagem...'
              disabled={recording || transcribing || disabled}
              className='border-0 shadow-none bg-transparent resize-none backdrop-blur-none min-h-16 max-h-32 placeholder:text-muted-foreground text-foreground hover:bg-transparent hover:border-0 focus:bg-transparent focus:border-0 focus:shadow-none'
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
                        <span className='text-sm text-foreground/80 font-medium'>
                          Transcrevendo áudio...
                        </span>
                      </>
                    ) : (
                      <>
                        <div className='w-2 h-2 bg-red-500 rounded-full animate-pulse' />
                        <span className='text-sm text-foreground/80 font-medium'>
                          Gravando
                        </span>
                        <span className='text-sm text-muted-foreground font-mono'>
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
                        className='h-8 px-3 hover:bg-red-500/20 text-red-400 hover:text-red-300 transition-colors'
                      >
                        Cancelar
                      </Button>
                      <Button
                        type='button'
                        size='sm'
                        onClick={() => stopRecording(setValue)}
                        className='h-8 px-3 bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 border-0 transition-colors'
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
                <div className='flex items-center gap-2'>
                  <ChatModeBadge mode={chatMode} setMode={setChatMode} />
                </div>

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

                      {messageValue?.trim() && (
                        <Button
                          type='button'
                          size='icon'
                          onClick={() => handleSubmit(onSubmit)()}
                          className='h-9 w-9 rounded-lg bg-blue-500 hover:bg-blue-600 border-0 transition-colors shadow-lg shadow-blue-500/20'
                        >
                          <ArrowRight01Icon className='size-5 text-white' />
                        </Button>
                      )}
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
