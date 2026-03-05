import { create } from 'zustand';
import { ChatMode, MessageRole, type Message } from '@/types/api';

type ChatState = {
  sessionId: string | undefined;
  chatMode: ChatMode | undefined;
  messages: Message[];
  isConversationStarted: boolean;

  setSessionId: (sessionId: string | undefined) => void;
  setChatMode: (chatMode: ChatMode | undefined) => void;
  addMessage: (content: string, role: MessageRole) => void;
  setMessages: (messages: Message[]) => void;
  startConversation: () => void;
  resetChat: () => void;
  syncFromServer: (messages: Message[]) => void;

  setSuggestivePath: (pathname: string) => void;
  suggestivePath: string | undefined;

  suggestiveRedirect: { path: string; label: string } | undefined;
  setSuggestiveRedirect: (
    redirect: { path: string; label: string } | undefined,
  ) => void;
};

export const useChatStore = create<ChatState>((set, get) => ({
  sessionId: undefined,
  chatMode: undefined,
  messages: [],
  isConversationStarted: false,

  setSessionId: (sessionId) => set({ sessionId }),
  setChatMode: (chatMode) => set({ chatMode }),

  addMessage: (content, role) => {
    const randomId = `${Math.floor(Math.random() * 10000) + 1}`;
    const newMessage: Message = {
      content,
      role,
      _id: randomId,
      createdAt: Date.now().toString(),
    };
    set((state) => ({ messages: [...state.messages, newMessage] }));
  },

  setMessages: (messages) => set({ messages }),

  startConversation: () => set({ isConversationStarted: true }),

  resetChat: () =>
    set({
      sessionId: undefined,
      messages: [],
      isConversationStarted: false,
    }),

  syncFromServer: (serverMessages) => {
    const { isConversationStarted, messages } = get();
    if (isConversationStarted && messages.length > 0) {
      return;
    }
    const sorted = serverMessages.sort(
      (a, b) =>
        new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
    );
    set({ messages: sorted });
  },

  setSuggestivePath: (suggestivePath) => set({ suggestivePath }),
  suggestivePath: undefined,

  suggestiveRedirect: undefined,
  setSuggestiveRedirect: (suggestiveRedirect) => set({ suggestiveRedirect }),
}));
