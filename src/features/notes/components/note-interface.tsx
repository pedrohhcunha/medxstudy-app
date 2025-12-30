type NoteInferfaceProps = {
  originalContent: string;
  onChange: (content: string) => void;
};

export const NoteInferface = ({
  originalContent,
  onChange,
}: NoteInferfaceProps) => {
  return (
    <textarea
      className='h-full w-full py-10 px-14'
      value={originalContent}
      onChange={(e) => onChange(e.target.value)}
      placeholder='Comece a escrever...'
      style={{
        border: 'none',
        background: 'transparent',
        resize: 'none',
        boxShadow: 'none',
        outline: 'none',
      }}
    />
  );
};
