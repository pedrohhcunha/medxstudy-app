// src/components/ui/form/QuerySelect.tsx (or your file path)
import { useQuery, type QueryKey } from '@tanstack/react-query';
import { IconCheck, IconChevronDown } from '@tabler/icons-react'; // Using Tabler icons as per your code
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
  fetchItemFunction?: (
    // Optional function to fetch a single item by its value
    id: FieldPathValue<TFieldValues, TName>,
  ) => Promise<TDataItem | null | undefined>;
  valueAccessor: (item: TDataItem) => FieldPathValue<TFieldValues, TName>;
  labelAccessor: (item: TDataItem) => string;
  placeholder?: string;
  selectPlaceholder?: string;
  disabled?: boolean;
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
    fetchItemFunction, // Destructure new prop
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

  const currentFieldValue = field.value as
    | FieldPathValue<TFieldValues, TName>
    | undefined;

  // Main query for the list of options when dropdown is open
  const {
    data: optionsList, // Renamed to avoid confusion
    isLoading: isLoadingList, // Renamed
    error: listQueryError, // Renamed
  } = useQuery<TDataItem[], Error>({
    queryKey: [queryKeyBase, 'list', debouncedSearchQuery], // Added 'list' for clarity
    queryFn: () => fetchFunction(debouncedSearchQuery),
    enabled: open, // Only fetch when the popover is open
    staleTime: 1000 * 60 * 2, // 2 minutes
  });

  // Determine if the currently selected item is already in the fetched list
  const selectedOptionFromList = React.useMemo(
    () =>
      optionsList?.find(
        (option) => valueAccessor(option) === currentFieldValue,
      ),
    [optionsList, currentFieldValue, valueAccessor],
  );

  // Query to fetch the specific selected item if it's not in the list and a value exists
  const { data: initialSelectedItemData, isLoading: isLoadingInitialItem } =
    useQuery<TDataItem | null | undefined, Error>({
      // Unique query key for fetching a single item
      queryKey: [queryKeyBase, 'detail', currentFieldValue],
      queryFn: async () => {
        if (
          !fetchItemFunction ||
          currentFieldValue === undefined ||
          currentFieldValue === null
        ) {
          return null; // Or undefined
        }
        return fetchItemFunction(currentFieldValue);
      },
      // Enable this query if:
      // 1. fetchItemFunction is provided
      // 2. There's a currentFieldValue
      // 3. The item is NOT already found in the optionsList
      // 4. The dropdown is NOT open (as the main list query would be active) - Optional: can fetch even if open
      enabled:
        !!fetchItemFunction &&
        currentFieldValue !== undefined &&
        currentFieldValue !== null &&
        !selectedOptionFromList,
      staleTime: 1000 * 60 * 5,
      refetchOnWindowFocus: false,
      refetchOnMount: true,
    });

  let displayLabel: string = selectPlaceholder;
  if (selectedOptionFromList) {
    displayLabel = labelAccessor(selectedOptionFromList);
  } else if (initialSelectedItemData) {
    displayLabel = labelAccessor(initialSelectedItemData);
  } else if (isLoadingInitialItem && currentFieldValue) {
    displayLabel = 'Carregando item...';
  } else if (
    currentFieldValue !== undefined &&
    currentFieldValue !== null &&
    currentFieldValue !== ''
  ) {
    displayLabel = `ID: ${String(currentFieldValue)}`;
  }

  const selectContent = (
    <Popover open={open} onOpenChange={setOpen} modal>
      <PopoverTrigger asChild>
        <Button
          variant='outline'
          role='combobox'
          aria-expanded={open}
          disabled={
            disabled ||
            (isLoadingInitialItem &&
              !selectedOptionFromList &&
              !initialSelectedItemData)
          }
          className={cn(
            'flex flex-row items-center w-full justify-between text-left font-normal pl-3 pr-2 py-2 h-10',
            !field.value && 'text-muted-foreground',
            'truncate hover:bg-transparent hover:text-foreground',
          )}
          onClick={() => !disabled && setOpen(!open)}
        >
          <span className='truncate inline-flex flex-1 w-full items-center'>
            {' '}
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
              {isLoadingList
                ? 'Carregando...'
                : listQueryError
                  ? `Erro: ${listQueryError.message}`
                  : 'Nenhum resultado encontrado.'}
            </CommandEmpty>
            {!isLoadingList && optionsList && optionsList.length > 0 && (
              <CommandGroup>
                {optionsList.map((item, index) => {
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
                        setSearchQuery('');
                      }}
                    >
                      <IconCheck
                        className={cn(
                          'mr-2 h-4 w-4 inline shrink-0',
                          itemValue === currentFieldValue
                            ? 'opacity-100'
                            : 'opacity-0',
                        )}
                      />
                      <span className='truncate'>{itemLabel}</span>{' '}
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

  return (
    <FieldWrapper label={label} error={fieldError} className='w-full'>
      {selectContent}
    </FieldWrapper>
  );
};
