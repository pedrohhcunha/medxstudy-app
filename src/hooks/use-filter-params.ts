import { useMemo } from 'react';
import { useSearchParams } from 'react-router';

export const useFilterParams = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentFilters = searchParams.get('filters');

  const initialFilters = useMemo(() => {
    try {
      return currentFilters ? JSON.parse(currentFilters) : undefined;
    } catch {
      return undefined;
    }
  }, [currentFilters]);

  const handleFiltersChange = (newFilters: string) => {
    setSearchParams((prev) => {
      const newParams = new URLSearchParams(prev);
      if (newFilters) {
        newParams.set('filters', newFilters);
      } else {
        newParams.delete('filters');
      }
      newParams.delete('page');
      return newParams;
    });
  };

  return {
    currentFilters,
    initialFilters,
    handleFiltersChange,
  };
};
