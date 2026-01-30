import { create } from 'zustand';

type StreamingState = {
  streamingContent: string | undefined;
  isStreaming: boolean;

  setStreamingContent: (streamingContent: string) => void;
  setIsStreaming: (isStreaming: boolean) => void;
};

export const useStreamingStore = create<StreamingState>((set) => ({
  streamingContent: '',
  isStreaming: false,

  setStreamingContent: (streamingContent) => set({ streamingContent }),
  setIsStreaming: (isStreaming) => set({ isStreaming }),
}));
