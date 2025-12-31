import { DefaultFormField } from '@/components/inputs/default-form-field';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer';
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormProvider,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useDrawerDirection } from '@/hooks/use-drawer-direction';
import { BRAZILIAN_STATES } from '@/lib/states';
import { transformToFilters } from '@/lib/utils/filters';
import { zodResolver } from '@hookform/resolvers/zod';
import { Settings02Icon, Delete02Icon } from 'hugeicons-react';
import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useSearchParams } from 'react-router';
import {
  studentFiltersFormSchema,
  type StudentFiltersFormValues,
} from '../form/student-filters.schema';

const filterConfig = {
  fullName: { type: 'text', operator: '$regex', options: 'i' },
  email: { type: 'text', operator: '$regex', options: 'i' },
  university: { type: 'text', operator: '$regex', options: 'i' },
  phone: { type: 'text', operator: '$regex' },
  state: { type: 'text', operator: 'eq' },
  createdAt: { type: 'text', operator: 'eq' },
} as const;

const defaultFilters: StudentFiltersFormValues = {
  fullName: '',
  email: '',
  university: '',
  phone: '',
  state: '',
  createdAt: '',
};

export function StudentFilters() {
  const drawerSide = useDrawerDirection() === 'right' ? 'right' : 'bottom';
  const [isOpen, setIsOpen] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();

  const currentFilters = useMemo<StudentFiltersFormValues>(() => {
    const params = Object.fromEntries(searchParams.entries());
    try {
      const filters = JSON.parse(params.filters || '{}');
      return {
        fullName: filters['userId.fullName']?.$regex || '',
        email: filters['userId.email']?.$regex || '',
        university: filters.university?.$regex || '',
        phone: filters.phone?.$regex || '',
        state: filters.state?.eq || '',
        createdAt: filters.createdAt?.eq || '',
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
    if (filters.fullName) {
      mappedFilters['userId.fullName'] = filters.fullName;
    }
    if (filters.email) {
      mappedFilters['userId.email'] = filters.email;
    }
    if (filters.university) {
      mappedFilters.university = filters.university;
    }
    if (filters.phone) {
      mappedFilters.phone = filters.phone;
    }
    if (filters.state) {
      mappedFilters.state = filters.state;
    }
    if (filters.createdAt) {
      mappedFilters.createdAt = filters.createdAt;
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

  const isDirty = useMemo(() => {
    return form.formState.isDirty;
  }, [form.formState.isDirty]);

  return (
    <Drawer open={isOpen} onOpenChange={setIsOpen}>
      <DrawerDescription className='sr-only'>
        Filtros de estudantes
      </DrawerDescription>
      <DrawerTrigger asChild>
        <div className='relative'>
          <Button
            variant='secondary'
            size='sm'
            leftIcon={<Settings02Icon className='size-4' />}
          >
            <span className='ml-1'>Filtrar</span>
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
      </DrawerTrigger>
      <DrawerContent side={drawerSide} className='h-full flex flex-col'>
        <DrawerHeader className='border-b border-border flex flex-row items-center gap-2'>
          <span className='flex items-center gap-2'>
            <Settings02Icon className='size-5' />
            <DrawerTitle className='text-gray-2'>Filtrar</DrawerTitle>
          </span>
        </DrawerHeader>
        <FormProvider {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className='flex flex-col h-full'
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
              }
            }}
          >
            <div className='flex-1 overflow-y-auto p-4 pb-20'>
              <div className='flex flex-col gap-4 max-w-full overflow-hidden'>
                <DefaultFormField
                  form={form}
                  name='fullName'
                  label='Nome'
                  placeholder='Buscar por nome'
                />

                <DefaultFormField
                  form={form}
                  name='email'
                  label='E-mail'
                  placeholder='Buscar por e-mail'
                />

                <DefaultFormField
                  form={form}
                  name='university'
                  label='Universidade'
                  placeholder='Buscar por universidade'
                />

                <DefaultFormField
                  form={form}
                  name='phone'
                  label='Telefone'
                  placeholder='Buscar por telefone'
                  maskType='phone'
                />

                <FormField
                  control={form.control}
                  name='state'
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Estado</FormLabel>
                      <Select
                        onValueChange={(value) => {
                          const newValue = value === 'all' ? '' : value;
                          form.setValue('state', newValue, {
                            shouldDirty: true,
                            shouldTouch: true,
                          });
                        }}
                        value={field.value || 'all'}
                      >
                        <FormControl>
                          <SelectTrigger className='w-full !h-12'>
                            <SelectValue placeholder='Selecione o estado' />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value='all'>Todos os estados</SelectItem>
                          {BRAZILIAN_STATES.map((state) => (
                            <SelectItem key={state.value} value={state.value}>
                              {state.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <DefaultFormField
                  form={form}
                  name='createdAt'
                  label='Data de criação'
                  placeholder='DD/MM/AAAA'
                  maskType='date'
                />
              </div>
            </div>
            <DrawerFooter className='flex flex-row gap-2 justify-end sticky bottom-0 z-10'>
              <Button
                variant='secondary'
                onClick={onClear}
                leftIcon={<Delete02Icon className='size-4' />}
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
            </DrawerFooter>
          </form>
        </FormProvider>
      </DrawerContent>
    </Drawer>
  );
}
