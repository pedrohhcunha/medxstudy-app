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
import { FormProvider } from '@/components/ui/form';
import { useDrawerDirection } from '@/hooks/use-drawer-direction';
import { transformToFilters } from '@/lib/utils/filters';
import { zodResolver } from '@hookform/resolvers/zod';
import { Settings02Icon, Delete02Icon } from 'hugeicons-react';

import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useSearchParams } from 'react-router';
import {
  scheduleFiltersFormSchema,
  type ScheduleFiltersFormValues,
} from '../form/schedule-filters.schema';

const filterConfig = {
  title: { type: 'text', operator: '$regex', options: 'i' },
  location: { type: 'text', operator: '$regex', options: 'i' },
} as const;

const defaultFilters: ScheduleFiltersFormValues = {
  title: '',
  location: '',
};

export function ScheduleFilters() {
  const drawerSide = useDrawerDirection() === 'right' ? 'right' : 'bottom';
  const [isOpen, setIsOpen] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();

  const currentFilters = useMemo<ScheduleFiltersFormValues>(() => {
    const params = Object.fromEntries(searchParams.entries());
    try {
      const filters = JSON.parse(params.filters || '{}');
      return {
        title: filters.title?.$regex || '',
        location: filters.location?.$regex || '',
      };
    } catch {
      return defaultFilters;
    }
  }, [searchParams]);

  const form = useForm<ScheduleFiltersFormValues>({
    resolver: zodResolver(scheduleFiltersFormSchema),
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

  const onSubmit = (data: ScheduleFiltersFormValues) => {
    const filters = transformToFilters(data, filterConfig);

    setSearchParams(
      (prev) => {
        if (Object.keys(filters).length === 0) {
          prev.delete('filters');
          prev.delete('page');
        } else {
          prev.set('filters', JSON.stringify(filters));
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
        Filtros de agendamentos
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
                  name='title'
                  label='Título'
                  placeholder='Buscar por título'
                />

                <DefaultFormField
                  form={form}
                  name='location'
                  label='Local'
                  placeholder='Buscar por local'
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
