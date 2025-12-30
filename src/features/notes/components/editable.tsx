import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/sonner';
import { PencilEdit01Icon, Tick02Icon } from 'hugeicons-react';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

type Props = {
  label?: string;
  initialValue?: string;
  onSave: (value: string) => Promise<void>;
  className?: string;
};

export function Editable({ initialValue = '', onSave, className }: Props) {
  const [value, setValue] = useState(initialValue);
  const [draft, setDraft] = useState(initialValue);
  const [editing, setEditing] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setValue(initialValue);
    setDraft(initialValue);
  }, [initialValue]);

  useEffect(() => {
    if (editing && inputRef.current) inputRef.current.focus();
  }, [editing]);

  const save = async (newValue?: string) => {
    const next = newValue ?? draft;
    if (next === value) {
      setEditing(false);
      setDraft(next);
      return;
    }

    try {
      await onSave(next);
      setValue(next);
      setEditing(false);
    } catch (err: any) {
      toast.error('Falha ao alterar o título');
    }
  };

  const cancel = () => {
    setDraft(value);
    setEditing(false);
  };

  return (
    <div className='max-w-4xl w-full'>
      <div className='flex items-center gap-2'>
        {!editing ? (
          <div
            className='flex-1 cursor-pointer'
            onClick={() => setEditing(true)}
          >
            <h1 className={cn('text-sm', className)}>
              {value || (
                <span className='text-muted-foreground'>(sem título)</span>
              )}
            </h1>
          </div>
        ) : (
          <input
            ref={inputRef}
            className={cn(
              'flex-1 rounded-md border px-3 py-2 bg-background outline-none focus:ring-2 focus:ring-ring',
              className,
            )}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') save();
              if (e.key === 'Escape') cancel();
            }}
            onBlur={() => save()}
          />
        )}

        {!editing ? (
          <Button
            onClick={() => setEditing(true)}
            size='smallIcon'
            variant='ghost'
          >
            <PencilEdit01Icon />
          </Button>
        ) : (
          <Button size='smallIcon' variant='ghost'>
            <Tick02Icon />
          </Button>
        )}
      </div>
    </div>
  );
}
