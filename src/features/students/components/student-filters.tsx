import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  FormField,
  FormItem,
  FormMessage,
  FormProvider,
} from '@/components/ui/form';
import { FieldWrapper } from '@/components/ui/form/field-wrapper';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { BRAZILIAN_STATES } from '@/lib/states';
import { transformToFilters } from '@/lib/utils/filters';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Settings02Icon,
  Delete02Icon,
  Cancel01Icon,
  Calendar03Icon,
} from 'hugeicons-react';
import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useSearchParams } from 'react-router';
import {
  studentFiltersFormSchema,
  type StudentFiltersFormValues,
} from '../form/student-filters.schema';
import { STUDENT_STATUS_OPTIONS } from '../lib/constants';

const filterConfig = {
  status: { type: 'array', operator: 'in' },
  university: { type: 'text', operator: '$regex', options: 'i' },
  state: { type: 'text', operator: 'eq' },
  createdAtFrom: { type: 'date', operator: 'gte' },
  createdAtTo: { type: 'date', operator: 'lte' },
} as const;

const defaultFilters: StudentFiltersFormValues = {
  status: [],
  university: '',
  state: '',
  createdAtFrom: '',
  createdAtTo: '',
};

export function StudentFilters() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();

  const currentFilters = useMemo<StudentFiltersFormValues>(() => {
    const params = Object.fromEntries(searchParams.entries());
    try {
      const filters = JSON.parse(params.filters || '{}');
      return {
        status: filters['userId.status']?.in || [],
        university: filters.university?.$regex || '',
        state: filters.state?.eq || '',
        createdAtFrom: filters.createdAt?.gte || '',
        createdAtTo: filters.createdAt?.lte || '',
      };
    } catch {
      return defaultFilters;
    }
  }, [searchParams]);

  const form = useForm<StudentFiltersFormValues>({
    resolver: zodResolver(studentFiltersFormSchema),
    defaultValues: currentFilters,
  });

  const activeFiltersCount = useMemo(() => {
    const params = Object.fromEntries(searchParams.entries());
    try {
      const filters = JSON.parse(params.filters || '{}');
      return Object.keys(filters).length;
    } catch {
      return 0;
    }
  }, [searchParams]);

  const onSubmit = (data: StudentFiltersFormValues) => {
    const filters = transformToFilters(data, filterConfig);

    // Map form fields to API field names
    const mappedFilters: Record<string, any> = {};

    if (filters.status) {
      mappedFilters['userId.status'] = filters.status;
    }
    if (filters.university) {
      mappedFilters.university = filters.university;
    }
    if (filters.state) {
      mappedFilters.state = filters.state;
    }

    // Merge createdAtFrom and createdAtTo into a single createdAt field
    if (filters.createdAtFrom || filters.createdAtTo) {
      mappedFilters.createdAt = {
        ...(filters.createdAtFrom && { gte: filters.createdAtFrom.gte }),
        ...(filters.createdAtTo && { lte: filters.createdAtTo.lte }),
      };
    }

    setSearchParams(
      (prev) => {
        if (Object.keys(mappedFilters).length === 0) {
          prev.delete('filters');
          prev.delete('page');
        } else {
          prev.set('filters', JSON.stringify(mappedFilters));
          prev.set('page', '1');
        }
        return prev;
      },
      {
        replace: true,
      },
    );

    setIsOpen(false);
  };

  const onClear = () => {
    form.reset(defaultFilters);
    setSearchParams((prev) => {
      prev.delete('filters');
      prev.delete('page');
      return prev;
    });
    setIsOpen(false);
  };

  const isDirty = form.formState.isDirty;

  const statusOptions = STUDENT_STATUS_OPTIONS;

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogDescription className='sr-only'>
        Filtros de estudantes
      </DialogDescription>
      <DialogTrigger asChild>
        <div className='relative'>
          <Button
            variant='secondary'
            leftIcon={<Settings02Icon className='size-4' />}
          >
            Filtrar
          </Button>
          {activeFiltersCount > 0 && (
            <Badge
              variant='secondary'
              className='absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center'
            >
              {activeFiltersCount}
            </Badge>
          )}
        </div>
      </DialogTrigger>
      <DialogContent
        className='p-0 flex w-full flex-col justify-between sm:max-w-135 max-w-200 overflow-hidden! rounded-6xl border dark:border-border/60 dark:bg-background/95 max-h-[90vh]'
        showCloseButton={false}
      >
        <div className='flex flex-col min-h-0'>
          <DialogHeader className='relative p-6 py-4 overflow-hidden mb-0 border-b dark:border-border/40 shrink-0'>
            <div className='relative z-10 flex items-center justify-between h-10 mb-0'>
              <DialogTitle className='font-light leading-none'>
                Filtrar Estudantes
              </DialogTitle>
              <DialogClose asChild>
                <button
                  type='button'
                  aria-label='Fechar'
                  className='inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:text-foreground hover:bg-muted/30 transition cursor-pointer'
                >
                  <Cancel01Icon className='size-4' />
                </button>
              </DialogClose>
            </div>
            <DialogDescription className='relative z-10'>
              Aplique filtros para refinar sua busca
            </DialogDescription>
            <div className='absolute -top-4 -left-4 w-40 h-40 bg-linear-to-br from-primary/40 to-primary-darker/20 rounded-full blur-2xl pointer-events-none'></div>
            <div className='absolute -top-6 -right-6 w-48 h-48 bg-linear-to-bl from-primary-darker/35 to-primary-lighter/15 rounded-full blur-2xl pointer-events-none'></div>
            <div className='absolute top-1/2 -left-2 w-36 h-36 bg-linear-to-tr from-primary-lighter to-primary/15 rounded-full blur-2xl pointer-events-none'></div>
            <div className='absolute top-1/2 -right-2 w-36 h-36 bg-linear-to-bl from-primary-darker/30 to-primary-lighter/12 rounded-full blur-2xl pointer-events-none'></div>
            <div className='absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-32 h-32 bg-linear-to-t from-primary-lighter/25 to-primary-darker/10 rounded-full blur-2xl pointer-events-none'></div>
            <div className='absolute inset-0 bg-linear-to-r from-primary/3 via-primary-lighter/10 to-primary-darker/3 pointer-events-none rounded-lg'></div>
          </DialogHeader>
          <FormProvider {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className='flex flex-col min-h-0'
            >
              <div className='flex-1 overflow-y-auto p-6'>
                <div className='space-y-6'>
                  <FormField
                    control={form.control}
                    name='status'
                    render={({ field }) => (
                      <FormItem>
                        <FieldWrapper label='Status'>
                          <div className='space-y-3'>
                            {statusOptions.map((status) => (
                              <div
                                key={status.value}
                                className='flex items-center gap-3'
                              >
                                <Checkbox
                                  id={`status-${status.value}`}
                                  checked={field.value?.includes(status.value)}
                                  onCheckedChange={(checked) => {
                                    const currentValue = field.value || [];
                                    const newValue = checked
                                      ? [...currentValue, status.value]
                                      : currentValue.filter(
                                          (v) => v !== status.value,
                                        );
                                    field.onChange(newValue);
                                  }}
                                />
                                <Label
                                  htmlFor={`status-${status.value}`}
                                  className='font-normal cursor-pointer text-sm'
                                >
                                  {status.label}
                                </Label>
                              </div>
                            ))}
                          </div>
                        </FieldWrapper>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name='university'
                    render={({ field }) => (
                      <FormItem>
                        <FieldWrapper label='Universidade'>
                          <Input
                            placeholder='Buscar por universidade'
                            {...field}
                          />
                        </FieldWrapper>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name='state'
                    render={({ field }) => (
                      <FormItem>
                        <FieldWrapper label='Estado'>
                          <Select
                            onValueChange={(value) => {
                              const newValue = value === 'all' ? '' : value;
                              field.onChange(newValue);
                            }}
                            value={field.value || 'all'}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder='Selecione o estado' />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value='all'>
                                Todos os estados
                              </SelectItem>
                              {BRAZILIAN_STATES.map((state) => (
                                <SelectItem
                                  key={state.value}
                                  value={state.value}
                                >
                                  {state.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </FieldWrapper>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div>
                    <FieldWrapper label='Período de Criação'>
                      <div className='grid grid-cols-2 gap-3'>
                        <FormField
                          control={form.control}
                          name='createdAtFrom'
                          render={({ field }) => (
                            <FormItem>
                              <div className='relative'>
                                <input
                                  type='date'
                                  className='flex h-12 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none backdrop-blur-[20px] transition-all duration-200 hover:border-white/20 hover:bg-white/10 focus:border-primary/50 focus:bg-white/10 focus:shadow-[0px_1px_0px_0px_rgba(0,0,0,0.05),0px_2px_2px_0px_rgba(0,0,0,0.05),0_0_0_3px_rgba(27,100,211,0.1)] disabled:cursor-not-allowed disabled:opacity-50 [&::-webkit-calendar-picker-indicator]:opacity-0 pr-10'
                                  {...field}
                                />
                                <Calendar03Icon className='absolute right-3 top-1/2 -translate-y-1/2 size-5 text-muted-foreground pointer-events-none' />
                              </div>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name='createdAtTo'
                          render={({ field }) => (
                            <FormItem>
                              <div className='relative'>
                                <input
                                  type='date'
                                  className='flex h-12 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none backdrop-blur-[20px] transition-all duration-200 hover:border-white/20 hover:bg-white/10 focus:border-primary/50 focus:bg-white/10 focus:shadow-[0px_1px_0px_0px_rgba(0,0,0,0.05),0px_2px_2px_0px_rgba(0,0,0,0.05),0_0_0_3px_rgba(27,100,211,0.1)] disabled:cursor-not-allowed disabled:opacity-50 [&::-webkit-calendar-picker-indicator]:opacity-0 pr-10'
                                  {...field}
                                />
                                <Calendar03Icon className='absolute right-3 top-1/2 -translate-y-1/2 size-5 text-muted-foreground pointer-events-none' />
                              </div>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                    </FieldWrapper>
                  </div>
                </div>
              </div>
              <DialogFooter className='p-6 border-t dark:border-border/40 flex items-center justify-center gap-2'>
                <Button
                  variant='secondary'
                  onClick={onClear}
                  leftIcon={<Delete02Icon className='size-4' />}
                  type='button'
                >
                  Limpar
                </Button>
                <Button
                  type='submit'
                  disabled={!isDirty}
                  leftIcon={<Settings02Icon className='size-4' />}
                >
                  Filtrar
                </Button>
              </DialogFooter>
            </form>
          </FormProvider>
        </div>
      </DialogContent>
    </Dialog>
  );
}
