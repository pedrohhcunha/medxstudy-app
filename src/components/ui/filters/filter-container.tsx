import { Button } from '@/components/ui/button';
import { FilterField } from './filter-field';
import type { FilterConfig, FilterOperation, Filter } from '@/types/filters';
import type { FilterValue } from '@/types/api';
import { useFilters } from '@/hooks/use-filters';
import { X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { FILTER_OPERATION_LABELS } from '@/types/filters';

interface FilterContainerProps<TEntity> {
  configs: FilterConfig<TEntity>[];
  onFiltersChange?: (serializedFilters: string) => void;
  defaultFilters?: Filter;
}

export const FilterContainer = <TEntity extends Record<string, any>>({
  configs,
  onFiltersChange,
  defaultFilters,
}: FilterContainerProps<TEntity>) => {
  const {
    filters,
    activeFilters,
    setFilter,
    clearFilter,
    clearAllFilters,
    getSerializedFilters,
  } = useFilters({
    defaultFilters,
    onFilterChange: () => {
      // Remove automatic filter change
    },
  });

  const handleFilterChange = (
    field: string,
    operation: FilterOperation,
    value: FilterValue | undefined,
  ) => {
    setFilter(field, operation, value);
  };

  const handleApplyFilters = () => {
    // Check if there are any filters with meaningful values
    const hasActiveFilters = Object.entries(filters).some(([_, operations]) => {
      const operation = Object.keys(operations)[0] as FilterOperation;
      const value = operations[operation];
      return value !== '' && value !== undefined;
    });

    if (hasActiveFilters) {
      onFiltersChange?.(getSerializedFilters());
    } else {
      onFiltersChange?.('');
    }
  };

  const handleClearAllFilters = () => {
    clearAllFilters();
    // Force a re-render of all filter fields by resetting their values
    configs.forEach((config) => {
      handleFilterChange(config.field as string, 'eq', undefined);
    });
    onFiltersChange?.('');
  };

  const getDisplayValue = (
    value: FilterValue | FilterValue[] | undefined,
  ): string => {
    if (Array.isArray(value)) {
      return value.join(', ');
    }
    return value?.toString() || '';
  };

  const displayableFilters = activeFilters.filter((field) => {
    const filterValue = filters[field];
    const operation = Object.keys(filterValue)[0] as FilterOperation;
    const value = filterValue[operation];
    return value !== '' && value !== undefined;
  });

  return (
    <div className='space-y-4'>
      <div className='flex flex-wrap gap-2'>
        {displayableFilters.map((field) => {
          const config = configs.find((c) => c.field === field);
          if (!config) return null;

          const filterValue = filters[field];
          const operation = Object.keys(filterValue)[0] as FilterOperation;
          const value = filterValue[operation];

          return (
            <Badge
              key={field}
              variant='secondary'
              className='flex items-center gap-1'
            >
              <span>
                {config.label}: {FILTER_OPERATION_LABELS[operation]}{' '}
                {getDisplayValue(value)}
              </span>
              <Button
                variant='ghost'
                size='sm'
                className='h-4 w-4 p-0'
                onClick={() => {
                  clearFilter(field);
                  handleApplyFilters();
                }}
              >
                <X className='h-3 w-3' />
              </Button>
            </Badge>
          );
        })}
      </div>

      <div className='grid gap-4 md:grid-cols-2 lg:grid-cols-3'>
        {configs.map((config) => {
          const filterValue = filters[config.field as string] || {};
          const operation =
            (Object.keys(filterValue)[0] as FilterOperation) || 'eq';
          const value = filterValue[operation];
          const normalizedValue = Array.isArray(value) ? value[0] : value;

          // Don't show empty string values in the input
          const displayValue =
            normalizedValue === '' ? undefined : normalizedValue;

          return (
            <FilterField<TEntity>
              key={config.field as string}
              config={config}
              value={displayValue}
              operation={operation}
              onValueChange={(newValue) =>
                handleFilterChange(config.field as string, operation, newValue)
              }
              onOperationChange={(newOperation) =>
                handleFilterChange(
                  config.field as string,
                  newOperation,
                  displayValue,
                )
              }
            />
          );
        })}
      </div>

      <div className='flex justify-end gap-2'>
        <div className='flex justify-end'>
          <Button onClick={handleClearAllFilters} variant='outline'>
            Limpar todos
          </Button>
        </div>

        <div className='flex justify-end'>
          <Button onClick={handleApplyFilters} variant='secondary'>
            Aplicar Filtros
          </Button>
        </div>
      </div>
    </div>
  );
};
