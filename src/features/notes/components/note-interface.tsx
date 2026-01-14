import { RichTextEditor } from '@/components/inputs/rich-text-editor';

type NoteInferfaceProps = {
  originalContent: string;
  onChange: (content: string) => void;
};

export const NoteInferface = ({
  originalContent,
  onChange,
}: NoteInferfaceProps) => {
  return (
    <RichTextEditor
      content={originalContent}
      onChange={onChange}
      className='h-full w-full'
    />
  );
};
