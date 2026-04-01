import { create } from 'zustand';

type NoteDraft = {
  title: string;
  content: string;
  serverTitle: string;
  serverContent: string;
  isHydrated: boolean;
  isSaving: boolean;
  dirty: boolean;
  error: string | null;
};

type NoteEditorState = {
  notes: Record<string, NoteDraft>;
  hydrateNote: (noteId: string, title: string, content: string) => void;
  setDraftTitle: (noteId: string, title: string) => void;
  setDraftContent: (noteId: string, content: string) => void;
  commitServerPatch: (
    noteId: string,
    patch: { title?: string; content?: string },
  ) => void;
  setSaving: (noteId: string, isSaving: boolean) => void;
  setError: (noteId: string, error: string | null) => void;
};

const ensureNoteDraft = (
  notes: Record<string, NoteDraft>,
  noteId: string,
): NoteDraft => {
  return (
    notes[noteId] ?? {
      title: '',
      content: '',
      serverTitle: '',
      serverContent: '',
      isHydrated: false,
      isSaving: false,
      dirty: false,
      error: null,
    }
  );
};

export const useNoteEditorStore = create<NoteEditorState>((set) => ({
  notes: {},

  hydrateNote: (noteId, title, content) =>
    set((state) => ({
      notes: {
        ...state.notes,
        [noteId]: {
          title,
          content,
          serverTitle: title,
          serverContent: content,
          isHydrated: true,
          isSaving: false,
          dirty: false,
          error: null,
        },
      },
    })),

  setDraftTitle: (noteId, title) =>
    set((state) => {
      const current = ensureNoteDraft(state.notes, noteId);
      const dirty =
        title !== current.serverTitle ||
        current.content !== current.serverContent;

      return {
        notes: {
          ...state.notes,
          [noteId]: {
            ...current,
            title,
            dirty,
            error: null,
          },
        },
      };
    }),

  setDraftContent: (noteId, content) =>
    set((state) => {
      const current = ensureNoteDraft(state.notes, noteId);
      const dirty =
        current.title !== current.serverTitle ||
        content !== current.serverContent;

      return {
        notes: {
          ...state.notes,
          [noteId]: {
            ...current,
            content,
            dirty,
            error: null,
          },
        },
      };
    }),

  commitServerPatch: (noteId, patch) =>
    set((state) => {
      const current = ensureNoteDraft(state.notes, noteId);
      const nextServerTitle = patch.title ?? current.serverTitle;
      const nextServerContent = patch.content ?? current.serverContent;
      const dirty =
        current.title !== nextServerTitle ||
        current.content !== nextServerContent;

      return {
        notes: {
          ...state.notes,
          [noteId]: {
            ...current,
            serverTitle: nextServerTitle,
            serverContent: nextServerContent,
            dirty,
            error: null,
          },
        },
      };
    }),

  setSaving: (noteId, isSaving) =>
    set((state) => {
      const current = ensureNoteDraft(state.notes, noteId);

      return {
        notes: {
          ...state.notes,
          [noteId]: {
            ...current,
            isSaving,
          },
        },
      };
    }),

  setError: (noteId, error) =>
    set((state) => {
      const current = ensureNoteDraft(state.notes, noteId);

      return {
        notes: {
          ...state.notes,
          [noteId]: {
            ...current,
            error,
          },
        },
      };
    }),
}));
