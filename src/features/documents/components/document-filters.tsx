import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Dialog,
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
import { transformToFilters } from '@/lib/utils/filters';
import { zodResolver } from '@hookform/resolvers/zod';
import { Settings02Icon, Delete02Icon } from 'hugeicons-react';
import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useSearchParams } from 'react-router';
import { z } from 'zod';
import {
  DOCUMENT_SUBJECT_OPTIONS,
  DOCUMENT_TYPE_OPTIONS,
} from '../lib/constants';

const SUBJECTS = DOCUMENT_SUBJECT_OPTIONS.map((option) => option.value);
const TYPES = DOCUMENT_TYPE_OPTIONS.map((option) => option.value);

const schema = z.object({
  subjects: z.array(z.string()).optional(),
  type: z.array(z.string()).optional(),
  tags: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

const filterConfig = {
  subjects: { type: 'array', operator: '$in' },
  type: { type: 'array', operator: '$in' },
  tags: { type: 'array', operator: '$in' },
} as const;

const defaultValues: FormValues = {
  subjects: [],
  type: [],
  tags: '',
};

export function DocumentFilters() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();

  const currentFilters = useMemo<FormValues>(() => {
    const params = Object.fromEntries(searchParams.entries());
    try {
      const filters = JSON.parse(params.filters || '{}');
      return {
        subjects: filters.subjects?.in || [],
        type: filters.type?.in || [],
        tags: filters.tags?.in || '',
      };
    } catch {
      return defaultValues;
    }
  }, [searchParams]);

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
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

  const onSubmit = (data: FormValues) => {
    const prepared = {
      ...data,
    };

    const filters = transformToFilters(prepared as any, filterConfig as any);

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
      { replace: true },
    );

    setIsOpen(false);
  };

  const onClear = () => {
    form.reset(defaultValues);
    setSearchParams((prev) => {
      prev.delete('filters');
      prev.delete('page');
      return prev;
    });
    setIsOpen(false);
  };

  const isDirty = form.formState.isDirty;

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogDescription className='sr-only'>
        Filtros de documentos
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
      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>Filtrar Documentos</DialogTitle>
        </DialogHeader>
        <FormProvider {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className='flex flex-col'
          >
            <div className='p-6 space-y-6 overflow-y-auto'>
              <FormField
                control={form.control}
                name='type'
                render={({ field }) => (
                  <FormItem>
                    <FieldWrapper label='Tipo'>
                      <div className='space-y-2'>
                        {TYPES.map((type) => (
                          <div key={type} className='flex items-center gap-3'>
                            <Checkbox
                              id={`type-${type}`}
                              checked={field.value?.includes(type)}
                              onCheckedChange={(checked) => {
                                const current = field.value || [];
                                const next = checked
                                  ? [...current, type]
                                  : current.filter((v) => v !== type);
                                field.onChange(next);
                              }}
                            />
                            <Label
                              htmlFor={`type-${type}`}
                              className='font-normal cursor-pointer text-sm'
                            >
                              {DOCUMENT_TYPE_OPTIONS.find(
                                (item) => item.value === type,
                              )?.label || type}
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
                name='subjects'
                render={({ field }) => (
                  <FormItem>
                    <FieldWrapper label='Assuntos'>
                      <div className='grid grid-cols-2 gap-2'>
                        {SUBJECTS.map((subject) => (
                          <div
                            key={subject}
                            className='flex items-center gap-3'
                          >
                            <Checkbox
                              id={`subject-${subject}`}
                              checked={field.value?.includes(subject)}
                              onCheckedChange={(checked) => {
                                const current = field.value || [];
                                const next = checked
                                  ? [...current, subject]
                                  : current.filter((v) => v !== subject);
                                field.onChange(next);
                              }}
                            />
                            <Label
                              htmlFor={`subject-${subject}`}
                              className='font-normal cursor-pointer text-sm'
                            >
                              {DOCUMENT_SUBJECT_OPTIONS.find(
                                (item) => item.value === subject,
                              )?.label || subject}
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
                name='tags'
                render={({ field }) => (
                  <FormItem>
                    <FieldWrapper label='Tags'>
                      <input
                        className='flex h-12 w-full rounded-xl border px-4 py-3 text-sm'
                        placeholder='tags separadas por vírgula'
                        {...field}
                      />
                    </FieldWrapper>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <DialogFooter className='p-6 border-t flex items-center justify-center gap-2'>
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
      </DialogContent>
    </Dialog>
  );
}
