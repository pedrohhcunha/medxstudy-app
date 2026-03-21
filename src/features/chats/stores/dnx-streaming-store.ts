import { create } from 'zustand';

type DNXStreamingState = {
  streamingContent: string | undefined;
  isStreaming: boolean;

  setStreamingContent: (streamingContent: string) => void;
  setIsStreaming: (isStreaming: boolean) => void;
};

export const useDNXStreamingStore = create<DNXStreamingState>((set) => ({
  streamingContent: '',
  isStreaming: false,

  setStreamingContent: (streamingContent) => set({ streamingContent }),
  setIsStreaming: (isStreaming) => set({ isStreaming }),
}));
