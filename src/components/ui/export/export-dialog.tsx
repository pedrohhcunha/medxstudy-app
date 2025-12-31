import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Checkbox } from '@/components/ui/checkbox';
import { type ExportFormat, type SelectableField } from '@/types/export';
import { Cancel01Icon } from 'hugeicons-react';

interface ExportDialogProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description: string;
  fields: SelectableField[];
  onExport: (selectedFields: string[], format: ExportFormat) => Promise<void>;
  isLoading?: boolean;
}

export function ExportDialog({
  isOpen,
  onClose,
  title,
  description,
  fields,
  onExport,
  isLoading = false,
}: ExportDialogProps) {
  const [selectedFields, setSelectedFields] = useState<string[]>([]);
  const [format, setFormat] = useState<ExportFormat>('pdf');

  const handleExport = async () => {
    const exportFields = selectedFields || [];
    await onExport(exportFields, format);
  };

  const toggleField = (field: string) => {
    setSelectedFields((current) =>
      current.includes(field)
        ? current.filter((f) => f !== field)
        : [...current, field],
    );
  };

  const selectAll = () => {
    setSelectedFields(fields.map((field) => field.field));
  };

  const unselectAll = () => {
    setSelectedFields([]);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent
        className='p-0 flex w-full flex-col justify-between sm:max-w-135 max-w-200 overflow-hidden! rounded-6xl border dark:border-border/60 dark:bg-background/95 max-h-[90vh]'
        showCloseButton={false}
      >
        <div className='flex flex-col min-h-0'>
          <DialogHeader className='relative p-6 py-4 overflow-hidden mb-0 border-b dark:border-border/40 shrink-0'>
            <div className='relative z-10 flex items-center justify-between h-10 mb-0'>
              <DialogTitle className='font-light leading-none'>
                {title}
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
              {description}
            </DialogDescription>
            <div className='absolute -top-4 -left-4 w-40 h-40 bg-linear-to-br from-primary/40 to-primary-darker/20 rounded-full blur-2xl pointer-events-none'></div>

            <div className='absolute -top-6 -right-6 w-48 h-48 bg-linear-to-bl from-primary-darker/35 to-primary-lighter/15 rounded-full blur-2xl pointer-events-none'></div>

            <div className='absolute top-1/2 -left-2 w-36 h-36 bg-linear-to-tr from-primary-lighter to-primary/15 rounded-full blur-2xl pointer-events-none'></div>

            <div className='absolute top-1/2 -right-2 w-36 h-36 bg-linear-to-bl from-primary-darker/30 to-primary-lighter/12 rounded-full blur-2xl pointer-events-none'></div>

            <div className='absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-32 h-32 bg-linear-to-t from-primary-lighter/25 to-primary-darker/10 rounded-full blur-2xl pointer-events-none'></div>

            <div className='absolute inset-0 bg-linear-to-r from-primary/3 via-primary-lighter/10 to-primary-darker/3 pointer-events-none rounded-lg'></div>
          </DialogHeader>
          <div className='p-6 flex-1 overflow-y-auto min-h-0'>
            <div className='grid gap-6'>
              <div className='grid gap-3'>
                <Label className='text-sm font-medium'>Formato</Label>
                <RadioGroup
                  defaultValue={format}
                  onValueChange={(value) => setFormat(value as ExportFormat)}
                  className='flex items-center gap-4'
                >
                  <div className='flex items-center gap-2'>
                    <RadioGroupItem value='pdf' id='pdf' />
                    <Label htmlFor='pdf' className='font-normal cursor-pointer'>
                      PDF
                    </Label>
                  </div>
                  <div className='flex items-center gap-2'>
                    <RadioGroupItem value='csv' id='csv' />
                    <Label htmlFor='csv' className='font-normal cursor-pointer'>
                      CSV
                    </Label>
                  </div>
                </RadioGroup>
              </div>
              <div className='grid gap-3'>
                <div className='flex items-center justify-between'>
                  <Label className='text-sm font-medium'>Campos</Label>
                  <div className='flex gap-2'>
                    <Button
                      variant='outline'
                      size='xs'
                      type='button'
                      onClick={selectAll}
                    >
                      Selecionar todos
                    </Button>
                    <Button
                      variant='outline'
                      size='xs'
                      type='button'
                      onClick={unselectAll}
                    >
                      Limpar
                    </Button>
                  </div>
                </div>
                <ScrollArea className='h-60 rounded-lg border dark:border-border/60 p-4'>
                  <div className='grid gap-3'>
                    {fields.map((field) => (
                      <div
                        key={field.field}
                        className='flex items-center gap-2'
                      >
                        <Checkbox
                          id={field.field}
                          checked={selectedFields.includes(field.field)}
                          onCheckedChange={() => toggleField(field.field)}
                        />
                        <Label
                          htmlFor={field.field}
                          className='font-normal cursor-pointer'
                        >
                          {field.label}
                        </Label>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </div>
            </div>
          </div>
        </div>
        <DialogFooter className='p-6 border-t dark:border-border/40 flex items-center justify-center gap-2'>
          <Button variant='outline' onClick={onClose} type='button'>
            Cancelar
          </Button>
          <Button
            onClick={handleExport}
            disabled={isLoading}
            isLoading={isLoading}
            type='button'
          >
            Exportar
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
