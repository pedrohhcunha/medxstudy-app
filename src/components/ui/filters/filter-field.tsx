import { useCallback } from 'react';
import type { FilterConfig, FilterOperation } from '@/types/filters';
import type { FilterValue } from '@/types/api';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Form,
  FormControl,
  // FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { FILTER_OPERATIONS, FILTER_OPERATION_LABELS } from '@/types/filters';
import { z } from 'zod';

interface FilterFieldProps<TEntity> {
  config: FilterConfig<TEntity>;
  value?: FilterValue;
  operation?: FilterOperation;
  onValueChange: (value: FilterValue | undefined) => void;
  onOperationChange: (operation: FilterOperation) => void;
}

export const FilterField = <TEntity extends Record<string, any>>({
  config,
  value,
  operation,
  onValueChange,
  onOperationChange,
}: FilterFieldProps<TEntity>) => {
  const availableOperations = FILTER_OPERATIONS[config.type];

  const handleValueChange = useCallback(
    (newValue: string | number) => {
      if (config.type === 'number') {
        onValueChange(newValue === '' ? undefined : Number(newValue));
      } else {
        onValueChange(newValue === '' ? undefined : newValue);
      }
    },
    [config.type, onValueChange],
  );

  const renderInput = () => {
    switch (config.type) {
      case 'select':
        return (
          <Select
            value={value?.toString() || ''}
            onValueChange={handleValueChange}
          >
            <SelectTrigger>
              <SelectValue placeholder='Selecione...' />
            </SelectTrigger>
            <SelectContent>
              {config.options?.map((option) => (
                <SelectItem
                  key={option.value.toString()}
                  value={option.value.toString()}
                >
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        );
      case 'number':
        return (
          <Input
            type='number'
            value={value?.toString() || ''}
            onChange={(e) => handleValueChange(e.target.value)}
            placeholder={`${config.label}`}
          />
        );
      case 'date':
        return (
          <Input
            type='date'
            value={
              value ? new Date(value as string).toISOString().split('T')[0] : ''
            }
            onChange={(e) => handleValueChange(e.target.value)}
            placeholder={`${config.label}`}
          />
        );
      default:
        return (
          <Input
            type='text'
            value={value?.toString() || ''}
            onChange={(e) => handleValueChange(e.target.value)}
            placeholder={`${config.label}`}
          />
        );
    }
  };

  return (
    <div className='space-y-2'>
      <Form onSubmit={() => {}} schema={z.object({})}>
        {() => (
          <FormItem>
            <FormLabel>{config.label}</FormLabel>
            <div className='flex gap-2'>
              <div className='w-[160px]'>
                <Select
                  value={operation}
                  onValueChange={(op) =>
                    onOperationChange(op as FilterOperation)
                  }
                >
                  <SelectTrigger className='w-full'>
                    <SelectValue placeholder='Operação' />
                  </SelectTrigger>
                  <SelectContent>
                    {availableOperations.map((op) => (
                      <SelectItem key={op} value={op}>
                        {FILTER_OPERATION_LABELS[op]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className='flex-1'>
                <FormControl>{renderInput()}</FormControl>
              </div>
            </div>
            <FormMessage />
          </FormItem>
        )}
      </Form>
    </div>
  );
};
