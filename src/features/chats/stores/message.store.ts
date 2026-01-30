import { create } from 'zustand';
import { type Message } from '@/types/api';

type MessageState = {
  messages: Message[];

  addMessage: (message: Message) => void;
  setMessages: (messages: Message[]) => void;
  updateMessageId: (oldId: string, newId: string) => void;
};

export const useMessageStore = create<MessageState>((set) => ({
  messages: [],

  addMessage: (message: Message) => {
    set((state) => ({ messages: [...state.messages, message] }));
  },

  setMessages: (messages) => set({ messages }),
  updateMessageId: (oldId, newId) => {
    set((state) => ({
      messages: state.messages.map((message) =>
        message._id === oldId ? { ...message, _id: newId } : message,
      ),
    }));
  },
}));
