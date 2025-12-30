import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';
import { useDebounce } from '@/hooks/use-debounce';

export function useChatSearch() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(() => searchParams.get('search') || '');
  const debouncedSearch = useDebounce(search, 500);

  useEffect(() => {
    setSearchParams(
      (prev) => {
        const newParams = new URLSearchParams(prev);
        if (debouncedSearch) {
          newParams.set('search', debouncedSearch);
        } else {
          newParams.delete('search');
        }
        return newParams;
      },
      { replace: true },
    );
  }, [debouncedSearch, setSearchParams]);

  return {
    search,
    setSearch,
    debouncedSearch,
  };
}
