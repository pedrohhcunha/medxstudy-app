import { useEffect, useState } from 'react';
import { useUpdateNote } from '../api/use-update-note';
import { NotionEditor } from './notion-editor';
import { useDebounce } from '@/hooks/use-debounce';

type NoteInferfaceProps = {
  originalContent: string;
  noteId: string;
};

export const NoteInferface = ({
  originalContent,
  noteId,
}: NoteInferfaceProps) => {
  const { mutate } = useUpdateNote(noteId);
  const [Content, setContent] = useState(originalContent);
  const [isDirty, setIsDirty] = useState(false);
  const debounceValue = useDebounce(Content, 4000);

  useEffect(() => {
    if (!isDirty) return;

    mutate({ content: Content });
  }, [debounceValue]);

  const handleChange = (text: string) => {
    setIsDirty(true);
    setContent(text);
  };

  return <NotionEditor value={Content} onChange={handleChange} />;
};
