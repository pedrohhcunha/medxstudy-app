import { create } from 'zustand';

type FloatingStreamingState = {
  streamingContent: string | undefined;
  isStreaming: boolean;

  setStreamingContent: (streamingContent: string) => void;
  setIsStreaming: (isStreaming: boolean) => void;
};

export const useFloatingStreamingStore = create<FloatingStreamingState>(
  (set) => ({
    streamingContent: '',
    isStreaming: false,

    setStreamingContent: (streamingContent) => set({ streamingContent }),
    setIsStreaming: (isStreaming) => set({ isStreaming }),
  }),
);
