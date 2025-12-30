import { Button } from '@/components/ui/button';
import { Form } from '@/components/ui/form';
import { Textarea } from '@/components/ui/form/textarea';
import { useAudioRecording } from '@/hooks/use-audio-recording';
import { Mic01Icon, ArrowRight01Icon } from 'hugeicons-react';
import { z } from 'zod';

const chatMessageSchema = z.object({
  message: z.string().min(1, 'A mensagem não pode estar vazia'),
});

export type ChatMessageInput = z.infer<typeof chatMessageSchema>;

type ChatBarProps = {
  handleSendMessage: (values: ChatMessageInput) => void;
};

export const ChatBar = ({ handleSendMessage }: ChatBarProps) => {
  const {
    recording,
    transcribing,
    duration,
    formatTime,
    startRecording,
    stopRecording,
    cancelRecording,
  } = useAudioRecording();

  return (
    <Form
      onSubmit={async (values) => {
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
      {({ register, formState, watch, setValue, handleSubmit, reset }) => {
        const messageValue = watch('message');

        const onSubmit = async (values: ChatMessageInput) => {
          reset(); // Limpa imediatamente
          await handleSendMessage(values);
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
            className='w-full rounded-lg border border-white/10 flex flex-col overflow-hidden'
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
              disabled={recording || transcribing}
              className='w-full min-h-24 max-h-48 px-4 py-3 placeholder:text-white/60 text-white disabled:opacity-50 disabled:cursor-not-allowed'
              style={{
                border: 'none',
                background: 'transparent',
                resize: 'none',
                boxShadow: 'none',
                outline: 'none',
              }}
              onKeyDown={handleKeyPress}
            />

            {/* Barra de status de gravação/transcrição */}
            {(recording || transcribing) && (
              <div className='w-full px-4 py-2 border-t border-white/10 bg-white/5'>
                <div className='flex items-center justify-between'>
                  <div className='flex items-center gap-2'>
                    {transcribing ? (
                      <>
                        <div className='w-2 h-2 bg-blue-500 rounded-full animate-pulse' />
                        <span className='text-sm text-white/80 font-medium'>
                          Transcrevendo áudio...
                        </span>
                      </>
                    ) : (
                      <>
                        <div className='w-2 h-2 bg-red-500 rounded-full animate-pulse' />
                        <span className='text-sm text-white/80 font-medium'>
                          Gravando
                        </span>
                        <span className='text-sm text-white/60 font-mono'>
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
              <div className='flex items-center justify-between gap-3 px-4 py-2.5'>
                <div className='flex items-center gap-2'>
                  {/* Espaço para futuros botões de ação */}
                </div>

                <div className='flex items-center gap-2'>
                  {!recording && !transcribing && (
                    <>
                      <Button
                        type='button'
                        size='icon'
                        variant='ghost'
                        onClick={startRecording}
                        className='h-9 w-9 rounded-lg hover:bg-white/10 text-white/60 hover:text-white transition-colors'
                      >
                        <Mic01Icon className='size-5' />
                      </Button>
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
