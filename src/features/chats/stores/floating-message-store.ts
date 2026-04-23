import { create } from 'zustand';
import { type Message } from '@/types/api';

type FloatingMessageState = {
  sessionMessages: Record<string, Message[]>;

  getMessages: (sessionKey?: string) => Message[];
  addMessage: (sessionKey: string, message: Message) => void;
  setMessages: (sessionKey: string, messages: Message[]) => void;
  updateMessageId: (sessionKey: string, oldId: string, newId: string) => void;
  clearMessages: (sessionKey: string) => void;
  moveMessages: (fromSessionKey: string, toSessionKey: string) => void;
};

const EMPTY_MESSAGES: Message[] = [];

export const useFloatingMessageStore = create<FloatingMessageState>(
  (set, get) => ({
    sessionMessages: {},

    getMessages: (sessionKey) => {
      if (!sessionKey) {
        return EMPTY_MESSAGES;
      }

      return get().sessionMessages[sessionKey] ?? EMPTY_MESSAGES;
    },

    addMessage: (sessionKey, message) => {
      set((state) => ({
        sessionMessages: {
          ...state.sessionMessages,
          [sessionKey]: [...(state.sessionMessages[sessionKey] ?? []), message],
        },
      }));
    },

    setMessages: (sessionKey, messages) =>
      set((state) => ({
        sessionMessages: {
          ...state.sessionMessages,
          [sessionKey]: messages,
        },
      })),

    updateMessageId: (sessionKey, oldId, newId) => {
      set((state) => ({
        sessionMessages: {
          ...state.sessionMessages,
          [sessionKey]: (state.sessionMessages[sessionKey] ?? []).map(
            (message) =>
              message._id === oldId ? { ...message, _id: newId } : message,
          ),
        },
      }));
    },

    clearMessages: (sessionKey) => {
      set((state) => ({
        sessionMessages: {
          ...state.sessionMessages,
          [sessionKey]: [],
        },
      }));
    },

    moveMessages: (fromSessionKey, toSessionKey) => {
      if (fromSessionKey === toSessionKey) {
        return;
      }

      set((state) => {
        const sourceMessages = state.sessionMessages[fromSessionKey];

        if (!sourceMessages) {
          return state;
        }

        const nextSessionMessages = { ...state.sessionMessages };
        nextSessionMessages[toSessionKey] = sourceMessages;
        delete nextSessionMessages[fromSessionKey];

        return {
          sessionMessages: nextSessionMessages,
        };
      });
    },
  }),
);
