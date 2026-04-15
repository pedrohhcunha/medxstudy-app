import { create } from 'zustand';

type StreamingSessionState = {
  streamingContent: string;
  isStreaming: boolean;
  pendingRequestId?: string;
};

type FloatingStreamingState = {
  sessionStreaming: Record<string, StreamingSessionState>;

  getSessionStreaming: (sessionKey?: string) => StreamingSessionState;
  setStreamingContent: (sessionKey: string, streamingContent: string) => void;
  setIsStreaming: (sessionKey: string, isStreaming: boolean) => void;
  setPendingRequestId: (
    sessionKey: string,
    pendingRequestId: string | undefined,
  ) => void;
  clearSessionStreaming: (sessionKey: string) => void;
  moveSessionStreaming: (fromSessionKey: string, toSessionKey: string) => void;
};

const DEFAULT_STREAMING_STATE: StreamingSessionState = {
  streamingContent: '',
  isStreaming: false,
};

export const useFloatingStreamingStore = create<FloatingStreamingState>(
  (set, get) => ({
    sessionStreaming: {},

    getSessionStreaming: (sessionKey) => {
      if (!sessionKey) {
        return DEFAULT_STREAMING_STATE;
      }

      return get().sessionStreaming[sessionKey] ?? DEFAULT_STREAMING_STATE;
    },

    setStreamingContent: (sessionKey, streamingContent) =>
      set((state) => ({
        sessionStreaming: {
          ...state.sessionStreaming,
          [sessionKey]: {
            ...(state.sessionStreaming[sessionKey] ?? DEFAULT_STREAMING_STATE),
            streamingContent,
          },
        },
      })),

    setIsStreaming: (sessionKey, isStreaming) =>
      set((state) => ({
        sessionStreaming: {
          ...state.sessionStreaming,
          [sessionKey]: {
            ...(state.sessionStreaming[sessionKey] ?? DEFAULT_STREAMING_STATE),
            isStreaming,
          },
        },
      })),

    setPendingRequestId: (sessionKey, pendingRequestId) =>
      set((state) => ({
        sessionStreaming: {
          ...state.sessionStreaming,
          [sessionKey]: {
            ...(state.sessionStreaming[sessionKey] ?? DEFAULT_STREAMING_STATE),
            pendingRequestId,
          },
        },
      })),

    clearSessionStreaming: (sessionKey) =>
      set((state) => ({
        sessionStreaming: {
          ...state.sessionStreaming,
          [sessionKey]: {
            ...(state.sessionStreaming[sessionKey] ?? DEFAULT_STREAMING_STATE),
            isStreaming: false,
            streamingContent: '',
            pendingRequestId: undefined,
          },
        },
      })),

    moveSessionStreaming: (fromSessionKey, toSessionKey) => {
      if (fromSessionKey === toSessionKey) {
        return;
      }

      set((state) => {
        const sourceStreaming = state.sessionStreaming[fromSessionKey];

        if (!sourceStreaming) {
          return state;
        }

        const nextSessionStreaming = { ...state.sessionStreaming };
        nextSessionStreaming[toSessionKey] = sourceStreaming;
        delete nextSessionStreaming[fromSessionKey];

        return {
          sessionStreaming: nextSessionStreaming,
        };
      });
    },
  }),
);
