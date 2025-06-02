import { useQuery, type QueryKey } from '@tanstack/react-query';
import { IconCheck, IconChevronDown } from '@tabler/icons-react';
import React, { useState } from 'react';
import {
  type ControllerRenderProps,
  type FieldValues,
  type FieldPath,
  type FieldPathValue,
  type FieldError,
} from 'react-hook-form';

import { Button } from '@/components/ui/button';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { useDebounce } from '@/hooks/use-debounce';
import { cn } from '@/lib/utils';

import { FieldWrapper } from './field-wrapper';

interface QuerySelectProps<
  TDataItem,
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
> {
  field: ControllerRenderProps<TFieldValues, TName>;
  queryKeyBase: QueryKey;
  fetchFunction: (searchQuery: string) => Promise<TDataItem[]>;
  valueAccessor: (item: TDataItem) => FieldPathValue<TFieldValues, TName>;
  labelAccessor: (item: TDataItem) => string;
  placeholder?: string;
  selectPlaceholder?: string;
  disabled?: boolean;
  // Props for FieldWrapper
  label?: string;
  error?: FieldError | undefined;
}

export const QuerySelect = <
  TDataItem,
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
>(
  props: QuerySelectProps<TDataItem, TFieldValues, TName>,
) => {
  const {
    field,
    queryKeyBase,
    fetchFunction,
    valueAccessor,
    labelAccessor,
    placeholder = 'Buscar...',
    selectPlaceholder = 'Selecionar...',
    disabled = false,
    label,
    error: fieldError,
  } = props;

  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearchQuery = useDebounce(searchQuery, 300);

  const {
    data: options,
    isLoading,
    error: queryError,
  } = useQuery<TDataItem[], Error>({
    queryKey: [queryKeyBase, debouncedSearchQuery],
    queryFn: () => fetchFunction(debouncedSearchQuery),
    enabled: open,
    staleTime: 1000 * 60 * 2,
  });

  const currentFieldValue = field.value as
    | FieldPathValue<TFieldValues, TName>
    | undefined;

  const selectedOption = React.useMemo(
    () =>
      options?.find((option) => valueAccessor(option) === currentFieldValue),
    [options, currentFieldValue, valueAccessor],
  );

  let displayLabel: string = selectPlaceholder;
  if (selectedOption) {
    displayLabel = labelAccessor(selectedOption);
  } else if (
    currentFieldValue !== undefined &&
    currentFieldValue !== null &&
    currentFieldValue !== ''
  ) {
    displayLabel = `Selected: ${String(currentFieldValue)}`;
  }

  const selectContent = (
    <Popover open={open} onOpenChange={setOpen} modal>
      <PopoverTrigger asChild>
        <Button
          variant='outline'
          role='combobox'
          aria-expanded={open}
          disabled={disabled}
          className={cn(
            'flex flex-row items-center w-full justify-between text-left font-normal pl-2 truncate hover:bg-transparent hover:text-foreground',
            !field.value && 'text-muted-foreground',
          )}
          onClick={() => !disabled && setOpen(!open)}
        >
          <span className='truncate inline-flex flex-1 w-full'>
            {displayLabel}
          </span>
          <IconChevronDown className='h-4 w-4 shrink-0 opacity-50 inline' />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className='w-[--radix-popover-trigger-width] p-0'
        align='start'
      >
        <Command shouldFilter={false}>
          <CommandInput
            placeholder={placeholder}
            value={searchQuery}
            onValueChange={setSearchQuery}
            disabled={disabled}
          />
          <CommandList>
            <CommandEmpty>
              {isLoading
                ? 'Carregando...'
                : queryError
                  ? `Erro: ${queryError.message}`
                  : 'Nenhum resultado encontrado.'}
            </CommandEmpty>
            {!isLoading && options && options.length > 0 && (
              <CommandGroup>
                {options.map((item, index) => {
                  const itemValue = valueAccessor(item);
                  const itemLabel = labelAccessor(item);
                  return (
                    <CommandItem
                      key={String(itemValue) || index}
                      value={itemLabel}
                      onSelect={() => {
                        if (itemValue !== currentFieldValue) {
                          field.onChange(itemValue);
                        }
                        setOpen(false);
                      }}
                    >
                      <IconCheck
                        className={cn(
                          'mr-2 h-4 w-4 inline',
                          itemValue === currentFieldValue
                            ? 'opacity-100'
                            : 'opacity-0',
                        )}
                      />
                      {itemLabel}
                    </CommandItem>
                  );
                })}
              </CommandGroup>
            )}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );

  // Wrap the selectContent with FieldWrapper
  return (
    <FieldWrapper label={label} error={fieldError} className='w-full'>
      {selectContent}
    </FieldWrapper>
  );
};
