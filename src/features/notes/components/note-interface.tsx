import { RichTextEditor } from '@/components/inputs/rich-text-editor';
import { useNoteCompletion } from '../hooks/use-note-completion';

type NoteInferfaceProps = {
  originalContent: string;
  onChange: (content: string) => void;
};

export const NoteInferface = ({
  originalContent,
  onChange,
}: NoteInferfaceProps) => {
  const noteCompletion = useNoteCompletion();

  return (
    <RichTextEditor
      content={originalContent}
      onChange={onChange}
      className='h-full w-full'
      autocomplete={{
        completion: noteCompletion.completion,
        isLoading: noteCompletion.isLoading,
        requestCompletion: noteCompletion.requestCompletion,
        clearCompletion: noteCompletion.clearCompletion,
        stopCompletion: noteCompletion.stopCompletion,
      }}
    />
  );
};
