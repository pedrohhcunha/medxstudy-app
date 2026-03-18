import { create } from 'zustand';
import { type ChatMode } from '@/types/api';

type FloatingChatState = {
  sessionId: string | undefined;
  chatMode: ChatMode | undefined;

  setSessionId: (sessionId: string | undefined) => void;
  setChatMode: (chatMode: ChatMode | undefined) => void;

  suggestiveRedirect: { path: string; label: string } | undefined;
  setSuggestiveRedirect: (
    redirect: { path: string; label: string } | undefined,
  ) => void;
};

export const useFloatingChatStore = create<FloatingChatState>((set) => ({
  sessionId: undefined,
  chatMode: undefined,

  setSessionId: (sessionId) => set({ sessionId }),
  setChatMode: (chatMode) => set({ chatMode }),

  suggestiveRedirect: undefined,
  setSuggestiveRedirect: (suggestiveRedirect) => set({ suggestiveRedirect }),
}));
