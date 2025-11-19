import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@radix-ui/react-scroll-area';
import { Bot, Send, User as UserIcon } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useCreateMessage } from '../api/use-create-message';
import { toast } from '@/components/ui/sonner';
import { useMessages } from '../api/get-messages';
import { MessageRole, type Message, type User } from '@/types/api';
import { useUser } from '@/lib/auth';
import { AudioRecorder } from './audio-recorder';

type ChatInterfaceProps = {
  currentSessionId?: string;
};

export const ChatInferface = ({ currentSessionId }: ChatInterfaceProps) => {
  const [sessionId, setSessionId] = useState(currentSessionId);
  const { mutateAsync: sendMessage, isPending: pendingMessage } =
    useCreateMessage({});
  const { data: fetchedMessages } = useMessages({ sessionId });
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const { data: user } = useUser();

  useEffect(() => {
    if (fetchedMessages?.data?.length) {
      setMessages(fetchedMessages.data.sort());
    }
  }, [fetchedMessages?.data]);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages]);

  const addMessage = (content: string, role: MessageRole) => {
    const randomId = `${Math.floor(Math.random() * (10000 - 1 + 1)) + 1}`;
    setMessages((prevState) => [
      ...prevState,
      { content, role, _id: randomId, createdAt: Date.now().toString() },
    ]);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleSendMessage(input);
  };

  const handleSendMessage = async (message: string) => {
    try {
      setInput('');
      addMessage(message, MessageRole.User);
      const response = await sendMessage({ prompt: message, sessionId });
      if (!currentSessionId) {
        setSessionId(response.chatSessionId);
      }
      addMessage(response.message, MessageRole.Assistant);
    } catch (err) {
      console.error('Erro ao criar mensagem:', err);
      toast.error('Erro ao processar sua mensagem');
    }
  };

  const showOnboarding = checkOnboardProgress(user);

  if (showOnboarding && !messages.length) {
    return (
      <div className='flex flex-col h-[calc(100vh-300px)] overflow-y-scroll'>
        <div className='lg:col-span-2'>
          <Card className='h-full flex flex-col'>
            <CardContent className='flex-1 flex flex-col'>
              <div className='flex flex-col items-center justify-center h-full'>
                <Bot className='w-12 h-12 text-primary mb-4' />
                <h2 className='text-2xl font-bold mb-2 text-center'>
                  Bem-vindo ao MedXCHat!
                </h2>
                <p className='mb-6 text-muted-foreground text-center'>
                  Vamos configurar sua experiência personalizada. Clique para
                  começar o onboarding.
                </p>
                <Button
                  className='mt-2'
                  onClick={() => handleSendMessage('Começar Onboarding')}
                >
                  <span className='flex items-center gap-2'>
                    <Bot className='h-5 w-5' />
                    Começar Onboarding
                  </span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className='flex flex-col h-[calc(100vh-300px)] overflow-y-scroll'>
      <div className='lg:col-span-2'>
        <Card className='h-full flex flex-col'>
          <CardContent className='flex-1 flex flex-col'>
            <ScrollArea className='flex-1 pr-4' ref={scrollAreaRef}>
              <div className='space-y-4'>
                {messages.length > 0 ? (
                  messages.map((message) => (
                    <Message key={message._id} {...message} />
                  ))
                ) : (
                  <ShowOnboardingOptions
                    handleSendMessage={handleSendMessage}
                  />
                )}
              </div>
              {pendingMessage && (
                <div className='flex gap-3 justify-start mt-4'>
                  <div className='flex gap-3 max-w-[80%]'>
                    <div
                      className={
                        'w-8 h-8 rounded-full flex items-center justify-center bg-muted'
                      }
                    >
                      <Bot className='h-4 w-4' />
                    </div>
                    <div className='rounded-lg p-3 bg-muted text-muted-foreground'>
                      <p className='text-sm whitespace-pre-wrap'>
                        Pensando...{' '}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </ScrollArea>

            <div className='flex gap-2 mt-4'>
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder='Digitar'
                disabled={pendingMessage}
                className='flex-1'
              />
              <AudioRecorder setInput={setInput} />
              <Button
                className='rounded-full'
                onClick={() => handleSendMessage(input)}
                disabled={pendingMessage || !input.trim()}
              >
                <Send className='h-4 w-4' />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

const Message = ({ content, role, _id }: Message) => {
  return (
    <div
      key={_id}
      className={`flex gap-3 ${
        role === MessageRole.User ? 'justify-end' : 'justify-start'
      }`}
    >
      <div
        className={`flex gap-3 max-w-[80%] ${
          role === MessageRole.User ? 'flex-row-reverse' : ''
        }`}
      >
        <div
          className={`w-8 h-8 rounded-full flex items-center justify-center ${
            role === MessageRole.User
              ? 'bg-primary text-primary-foreground'
              : 'bg-muted'
          }`}
        >
          {role === MessageRole.User ? (
            <UserIcon className='h-4 w-4' />
          ) : (
            <Bot className='h-4 w-4' />
          )}
        </div>
        <div
          className={`rounded-lg p-3 ${
            role === MessageRole.User
              ? 'bg-primary text-primary-foreground'
              : 'bg-muted text-muted-foreground'
          }`}
        >
          <p className='text-sm whitespace-pre-wrap'>{content}</p>
        </div>
      </div>
    </div>
  );
};
const ShowOnboardingOptions = ({
  handleSendMessage,
}: {
  handleSendMessage: (message: string) => void;
}) => {
  return (
    <div className='flex flex-col gap-4'>
      <h1 className='font-semibold'>Seja bem vindo</h1>
      <h4 className='font-semibold'>
        Selecione uma opcao ou envie uma mensagem para começar
      </h4>
      <div className='w-xl self-center gap-y-4'>
        <ChatOptions
          title='Atualizar informações do onboarding'
          subTitle='Atualizar informações iniciais do seu perfil de estudo'
          onClick={() => {
            handleSendMessage('Atualizar informações do onboarding');
          }}
        />
        <ChatOptions
          title='Adicionar documentos'
          subTitle='Adicionar documentos para melhorar conhecimento do chat'
          onClick={() => {
            handleSendMessage('Adicionar documentos');
          }}
        />
        <ChatOptions
          title='Ajuda para revisão'
          subTitle='Pedir ajuda na revisão de alguma prova'
          onClick={() => {
            handleSendMessage('Ajuda para revisão');
          }}
        />
      </div>
    </div>
  );
};

type ChatOptionsType = {
  title: string;
  subTitle: string;
  onClick: () => void;
};

const ChatOptions = ({ title, subTitle, onClick }: ChatOptionsType) => {
  return (
    <div
      onClick={onClick}
      className='rounded-2xl bg-zinc-900 p-3 shadow-sm w-full mb-5'
    >
      <h2 className='text-lg font-semibold text-zinc-300 mb-2'>{title}</h2>
      <p className='text-sm text-zinc-400 mb-1'>{subTitle}</p>
    </div>
  );
};

const checkOnboardProgress = (user?: User | null) => {
  if (!user) return false;
  const { course, semester, study } = user.studentId!;

  return (
    !course ||
    !semester ||
    !study.difficulties ||
    !study.objective ||
    !study.routine
  );
};
