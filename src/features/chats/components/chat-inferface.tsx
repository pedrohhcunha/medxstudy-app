import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@radix-ui/react-scroll-area';
import { Bot, Send, User } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useCreateMessage } from '../api/use-create-message';
import { toast } from '@/components/ui/sonner';
import { useMessages } from '../api/get-messages';
import { MessageRole, type Message } from '@/types/api';

type ChatInterfaceProps = {
  currentSessionId?: string;
};

export const ChatInferface = ({ currentSessionId }: ChatInterfaceProps) => {
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const [input, setInput] = useState('');
  const [sessionId, setSessionId] = useState(currentSessionId);
  const { mutateAsync: sendMessage } = useCreateMessage({});
  const [messages, setMessages] = useState<Message[]>([]);
  const { data: fetchedMessages } = useMessages({ sessionId });

  const pendingMessage = false;

  const addMessage = (content: string, role: MessageRole) => {
    const randomId = `${Math.floor(Math.random() * (10000 - 1 + 1)) + 1}`;
    setMessages((prevState) => [
      ...prevState,
      { content, role, _id: randomId, createdAt: Date.now().toString() },
    ]);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleSendMessage();
  };

  const handleSendMessage = async () => {
    try {
      setInput('');
      addMessage(input, MessageRole.User);
      const response = await sendMessage({ prompt: input, sessionId });
      if (!currentSessionId) {
        setSessionId(response.chatSession._id);
      }
      addMessage(response.message, MessageRole.Assistant);
    } catch (err) {
      console.error('Erro ao criar mensagem:', err);
      toast.error('Erro ao processar sua mensagem');
    }
  };

  useEffect(() => {
    console.log('fetchedMessages?.data', fetchedMessages);
    if (fetchedMessages?.data?.length) {
      setMessages(fetchedMessages.data.sort());
    }
  }, [fetchedMessages?.data]);

  return (
    <div className='flex flex-col h-[calc(100vh-300px)] overflow-y-scroll'>
      <div className='lg:col-span-2'>
        <Card className='h-full flex flex-col'>
          <CardHeader className='pb-3'>
            <CardTitle className='text-lg'>
              Conversa com o assistente virtual
            </CardTitle>
          </CardHeader>
          <CardContent className='flex-1 flex flex-col'>
            <ScrollArea className='flex-1 pr-4' ref={scrollAreaRef}>
              <div className='space-y-4'>
                <Message
                  message={{
                    role: MessageRole.Assistant,
                    content: `Olá, sou um assitente virtual`,
                    timestamp: new Date(),
                  }}
                  showCommitDialog={() => null}
                />
                {messages.map((message) => (
                  <Message key={message._id} message={message} />
                ))}
              </div>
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
              <Button
                onClick={handleSendMessage}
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

const Message = ({ message }: any) => {
  return (
    <div
      key={message.id}
      className={`flex gap-3 ${
        message.role === MessageRole.User ? 'justify-end' : 'justify-start'
      }`}
    >
      <div
        className={`flex gap-3 max-w-[80%] ${
          message.role === MessageRole.User ? 'flex-row-reverse' : ''
        }`}
      >
        <div
          className={`w-8 h-8 rounded-full flex items-center justify-center ${
            message.role === MessageRole.User
              ? 'bg-primary text-primary-foreground'
              : 'bg-muted'
          }`}
        >
          {message.role === MessageRole.User ? (
            <User className='h-4 w-4' />
          ) : (
            <Bot className='h-4 w-4' />
          )}
        </div>
        <div
          className={`rounded-lg p-3 ${
            message.role === MessageRole.User
              ? 'bg-primary text-primary-foreground'
              : 'bg-muted text-muted-foreground'
          }`}
        >
          <p className='text-sm whitespace-pre-wrap'>{message.content}</p>

          {/* <div className='flex items-center justify-between mt-1'>
            <p className='text-xs opacity-60'>{message.timestamp.toString()}</p>
          </div> */}
        </div>
      </div>
    </div>
  );
};
