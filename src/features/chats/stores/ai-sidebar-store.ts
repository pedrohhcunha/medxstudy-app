import { create } from 'zustand';

type AISidebarState = {
  isOpen: boolean;
  pendingPrompt: string | null;
  toggle: () => void;
  open: () => void;
  close: () => void;
  openWithPrompt: (prompt: string) => void;
  clearPendingPrompt: () => void;
};

export const useAISidebarStore = create<AISidebarState>((set) => ({
  isOpen: false,
  pendingPrompt: null,
  toggle: () => set((s) => ({ isOpen: !s.isOpen })),
  open: () => set({ isOpen: true }),
  close: () => set({ isOpen: false }),
  openWithPrompt: (prompt) => set({ isOpen: true, pendingPrompt: prompt }),
  clearPendingPrompt: () => set({ pendingPrompt: null }),
}));
