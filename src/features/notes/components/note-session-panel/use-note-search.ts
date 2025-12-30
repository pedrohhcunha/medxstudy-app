import { useDebounce } from '@/hooks/use-debounce';
import { useState } from 'react';

export function useNoteSearch() {
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 300);

  return {
    search,
    setSearch,
    debouncedSearch,
  };
}
