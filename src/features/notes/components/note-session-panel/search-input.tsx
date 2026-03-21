import { Search01Icon } from 'hugeicons-react';
import { Input } from '@/components/ui/input';

type SearchInputProps = {
  value: string;
  onChange: (value: string) => void;
};

export function SearchInput({ value, onChange }: SearchInputProps) {
  return (
    <div className='relative flex-1'>
      <Search01Icon className='absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground' />
      <Input
        placeholder='Pesquisar'
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className='pl-9'
      />
    </div>
  );
}
