import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { toast } from '@/components/ui/sonner';
import { useUser } from '@/lib/auth';
import { MessageRole, type Message, type User } from '@/types/api';
import { ScrollArea } from '@radix-ui/react-scroll-area';
import {
  Bot,
  Check,
  ChevronRight,
  Copy,
  Send,
  User as UserIcon,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useMessages } from '../api/get-messages';
import { useCreateMessage } from '../api/use-create-message';
import { AudioRecorder } from './audio-recorder';
import { MarkdownRenderer } from './markdown-renderer';

type ChatInterfaceProps = {
  currentSessionId?: string;
};

export const ChatInferface = ({ currentSessionId }: ChatInterfaceProps) => {
  const [sessionId, setSessionId] = useState(currentSessionId);
  const { mutateAsync: sendMessage, isPending: pendingMessage } =
    useCreateMessage();
  const { data: fetchedMessages } = useMessages({ sessionId });
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const scrollViewportRef = useRef<HTMLDivElement>(null);
  const { data: user } = useUser();
  const showOnboarding = checkOnboardProgress(user?.studentId);

  useEffect(() => {
    if (currentSessionId) {
      setSessionId(currentSessionId);
      setMessages([]);
    }
  }, [currentSessionId]);

  useEffect(() => {
    if (fetchedMessages?.data?.length) {
      setMessages(fetchedMessages.data.sort());
    } else if (sessionId && !fetchedMessages?.data?.length) {
      setMessages([]);
    }
  }, [fetchedMessages?.data, sessionId]);

  useEffect(() => {
    if (scrollViewportRef.current) {
      scrollViewportRef.current.scrollTo({
        top: scrollViewportRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages.length, pendingMessage]);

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

  const handleSendMessage = async (prompt: string) => {
    try {
      setInput('');
      addMessage(prompt, MessageRole.User);
      const response = await sendMessage({ prompt, sessionId });
      if (!currentSessionId) {
        setSessionId(response.chatSessionId);
      }
      addMessage(response.message, MessageRole.Assistant);
    } catch (err) {
      console.error('Erro ao processar mensagem:', err);
      toast.error('Erro ao processar sua mensagem');
    }
  };

  if (showOnboarding && !messages.length) {
    return (
      <Card className='flex flex-col'>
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
    );
  }

  if (messages.length === 0) {
    return (
      <div className='flex flex-col flex-1 items-center justify-center px-4'>
        <div className='flex flex-col items-center w-full max-w-2xl gap-2'>
          <h1 className='text-3xl font-bold text-center'>Olá!</h1>
          <p className='text-md text-muted-foreground text-center'>
            Selecione uma opção ou envie uma mensagem para começar.
          </p>

          <div className='w-full mt-8'>
            <InputBar
              input={input}
              setInput={setInput}
              handleKeyPress={handleKeyPress}
              handleSendMessage={handleSendMessage}
              pendingMessage={pendingMessage}
            />
          </div>

          <div className='w-full mt-8'>
            <h2 className='text-lg font-semibold mb-4 text-left'>Sugestões:</h2>
            <div className='flex flex-col gap-3'>
              <ShowOnboardingOptions handleSendMessage={handleSendMessage} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className='flex flex-col flex-1 relative'>
      <ScrollArea
        ref={scrollViewportRef}
        className='flex-1 pr-4 scrollbar-minimal'
      >
        <div className='space-y-4 pb-32'>
          {messages.length > 0 ? (
            messages.map((message) => (
              <Message key={message._id} {...message} />
            ))
          ) : (
            <ShowOnboardingOptions handleSendMessage={handleSendMessage} />
          )}
          {pendingMessage && <PendingMessage />}
        </div>
      </ScrollArea>

      <div className='p-3 fixed w-full md:w-[80%] lg:w-[60%] left-1/2 -translate-x-1/2 bottom-0'>
        <InputBar
          input={input}
          setInput={setInput}
          handleKeyPress={handleKeyPress}
          handleSendMessage={handleSendMessage}
          pendingMessage={pendingMessage}
        />
      </div>
    </div>
  );
};

type InputBarProps = {
  input: string;
  setInput: (value: string) => void;
  handleKeyPress: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  handleSendMessage: (message: string) => void;
  pendingMessage: boolean;
  className?: string;
};

const InputBar = ({
  input,
  setInput,
  handleKeyPress,
  handleSendMessage,
  pendingMessage,
  className = '',
}: InputBarProps) => (
  <div className={`relative w-full ${className}`}>
    <Input
      value={input}
      onChange={(e) => setInput(e.target.value)}
      onKeyDown={handleKeyPress}
      type='text'
      placeholder='O que posso fazer por você?'
      disabled={pendingMessage}
      className='pl-9 h-15 rounded-full shadow-md border border-border pr-30'
    />

    <div
      className={`absolute top-1/2 -translate-y-1/2 ${
        input.trim() ? 'right-22' : 'right-5'
      }`}
    >
      <AudioRecorder setInput={setInput} />
    </div>

    {input.trim() && (
      <Button
        className='rounded-full absolute right-3 top-1/2 -translate-y-1/2'
        onClick={() => handleSendMessage(input)}
        disabled={pendingMessage || !input.trim()}
      >
        <Send className='h-4 w-4' />
      </Button>
    )}
  </div>
);

const Message = ({ content, role, _id }: Message) => {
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

  const isAssistant = role === MessageRole.Assistant;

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
          className={`rounded-lg p-3 relative group ${
            role === MessageRole.User
              ? 'bg-primary text-primary-foreground'
              : 'bg-muted text-muted-foreground'
          }`}
        >
          {isAssistant ? (
            <div className='pr-8'>
              <MarkdownRenderer content={content} />
            </div>
          ) : (
            <p className='text-sm whitespace-pre-wrap pr-8'>{content}</p>
          )}
          {isAssistant && (
            <Button
              variant='ghost'
              size='sm'
              onClick={handleCopy}
              className='absolute top-2 right-2 h-7 w-7 p-0 opacity-60 hover:opacity-100 transition-opacity'
              aria-label={copied ? 'Copiado!' : 'Copiar mensagem'}
              title={copied ? 'Copiado!' : 'Copiar mensagem'}
            >
              {copied ? (
                <Check className='h-4 w-4 text-green-500' />
              ) : (
                <Copy className='h-4 w-4' />
              )}
            </Button>
          )}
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
    <>
      <ChatOptions
        title='Atualizar informações do onboarding'
        subTitle='Atualizar informações iniciais do seu perfil de estudo'
        onClick={() => handleSendMessage('Atualizar informações do onboarding')}
      />

      <ChatOptions
        title='Adicionar documentos'
        subTitle='Adicionar documentos para melhorar conhecimento do chat'
        onClick={() => handleSendMessage('Adicionar documentos')}
      />

      <ChatOptions
        title='Ajuda para revisão'
        subTitle='Pedir ajuda na revisão de alguma prova'
        onClick={() => handleSendMessage('Ajuda para revisão')}
      />
    </>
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
      className='rounded-2xl px-3 py-2 w-full cursor-pointer hover:bg-muted-foreground/10 dark:hover:bg-zinc-800 transition-colors flex items-center justify-between'
    >
      <div className='flex-1'>
        <h2 className='text-md font-medium text-foreground dark:text-zinc-300 mb-1'>
          {title}
        </h2>
        <p className='text-sm text-muted-foreground dark:text-zinc-400 mb-1'>
          {subTitle}
        </p>
      </div>
      <ChevronRight className='h-5 w-5 text-muted-foreground dark:text-zinc-400 flex-shrink-0 ml-4' />
    </div>
  );
};

const PendingMessage = () => (
  <div className='flex gap-3 justify-start mt-4'>
    <div className='flex gap-3 max-w-[80%]'>
      <div className='w-8 h-8 rounded-full flex items-center justify-center bg-muted'>
        <Bot className='h-4 w-4' />
      </div>
      <div className='rounded-lg p-3 bg-muted text-muted-foreground'>
        <p className='text-sm whitespace-pre-wrap'>Pensando...</p>
      </div>
    </div>
  </div>
);

const checkOnboardProgress = (student?: User['studentId'] | null) => {
  if (!student) return false;
  const { university, state, phone, study } = student;

  return (
    !university ||
    !state ||
    !phone ||
    !study?.difficulties ||
    !study?.objective ||
    !study?.routine
  );
};
