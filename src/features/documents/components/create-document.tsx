import { Add01Icon } from 'hugeicons-react';
import { useRef, useState } from 'react';
import { toast } from '@/components/ui/sonner';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { useUploadDocument } from '../hooks/use-upload-document';
import { z } from 'zod';
import { Form } from '@/components/ui/form/form';
import {
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from '@/components/ui/form/form';
import { Input } from '@/components/ui/form/input';
import { Select } from '@/components/ui/form/select';

export const createDocumentInputSchema = z.object({
  title: z.string().optional(),
  contentType: z.string().optional(),
  topic: z.string().optional(),
  tags: z.string().optional(),
});

const TOPICS = [
  { label: 'Medicina', value: 'Medicina' },
  { label: 'Cardiologia', value: 'Cardiologia' },
  { label: 'Neurologia', value: 'Neurologia' },
  { label: 'Pediatria', value: 'Pediatria' },
  { label: 'Ortopedia', value: 'Ortopedia' },
  { label: 'Dermatologia', value: 'Dermatologia' },
  { label: 'Ginecologia', value: 'Ginecologia' },
  { label: 'Psiquiatria', value: 'Psiquiatria' },
  { label: 'Oftalmologia', value: 'Oftalmologia' },
  { label: 'Oncologia', value: 'Oncologia' },
  { label: 'Endocrinologia', value: 'Endocrinologia' },
  { label: 'Gastroenterologia', value: 'Gastroenterologia' },
  { label: 'Nefrologia', value: 'Nefrologia' },
  { label: 'Pneumologia', value: 'Pneumologia' },
  { label: 'Hematologia', value: 'Hematologia' },
  { label: 'Enfermagem', value: 'Enfermagem' },
  { label: 'Fisiologia', value: 'Fisiologia' },
  { label: 'Biologia', value: 'Biologia' },
  { label: 'Outros', value: 'Outros' },
];

const CONTENT_TYPES = [
  { label: 'Artigo', value: 'Artigo' },
  { label: 'Simulado', value: 'Simulado' },
  { label: 'Questões', value: 'Questões' },
  { label: 'Apostila', value: 'Apostila' },
  { label: 'Outro', value: 'Outro' },
];

export const CreateDocument = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);

  const uploadMutation = useUploadDocument();
  const [selectedFileName, setSelectedFileName] = useState<string | null>(null);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <div className='flex flex-row items-center'>
            <Add01Icon className='size-4 mr-2' />
            Novo documento
          </div>
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Enviar documento</DialogTitle>
          <DialogDescription>
            Preencha os campos do documento e selecione um arquivo (PDF). O
            documento será processado e disponibilizado no sistema.
          </DialogDescription>
        </DialogHeader>
        <div>
          <Form
            schema={createDocumentInputSchema}
            onSubmit={async (values) => {
              const file = fileInputRef.current?.files?.[0];
              if (!file) {
                toast.error('Selecione um arquivo PDF antes de enviar.');
                return;
              }

              const tagsArray = values.tags
                ? values.tags
                    .split(',')
                    .map((t) => t.trim())
                    .filter(Boolean)
                : undefined;

              try {
                await uploadMutation.mutateAsync({
                  file,
                  title: values.title,
                  contentType: values.contentType,
                  topic: values.topic,
                  tags: tagsArray,
                } as any);

                toast.success('Sucesso!', {
                  description: 'Documento enviado com sucesso',
                });
                setOpen(false);
                if (fileInputRef.current) fileInputRef.current.value = '';
              } catch {
                toast.error('Erro ao enviar documento');
              }
            }}
          >
            {(methods) => (
              <>
                <div className='space-y-4'>
                  <FormItem>
                    <FormLabel>Título</FormLabel>
                    <FormControl>
                      <Input
                        registration={methods.register('title')}
                        placeholder='Título do documento'
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>

                  <FormItem>
                    <FormLabel>Tipo de conteúdo</FormLabel>
                    <FormControl>
                      <Select
                        registration={methods.register('contentType')}
                        options={CONTENT_TYPES}
                        placeholder='Selecione o tipo'
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>

                  <FormItem>
                    <FormLabel>Tópico</FormLabel>
                    <FormControl>
                      <Select
                        registration={methods.register('topic')}
                        options={TOPICS}
                        placeholder='Selecione o tópico'
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>

                  <FormItem>
                    <FormLabel>Tags</FormLabel>
                    <FormControl>
                      <Input
                        registration={methods.register('tags')}
                        placeholder='tags separadas por vírgula'
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>

                  <input
                    ref={fileInputRef}
                    type='file'
                    className='hidden'
                    accept='application/pdf'
                    disabled={uploadMutation.isPending}
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) setSelectedFileName(f.name);
                      else setSelectedFileName(null);
                    }}
                  />

                  <div
                    role='button'
                    tabIndex={0}
                    onClick={() => fileInputRef.current?.click()}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ')
                        fileInputRef.current?.click();
                    }}
                    onDrop={(e) => {
                      e.preventDefault();
                      const f = e.dataTransfer.files?.[0];
                      if (!f) return;
                      if (fileInputRef.current) {
                        const dt = new DataTransfer();
                        dt.items.add(f);
                        // @ts-ignore - assigning files for user convenience
                        fileInputRef.current.files = dt.files;
                      }
                      setSelectedFileName(f.name);
                    }}
                    onDragOver={(e) => e.preventDefault()}
                    className='mt-2 flex items-center justify-between gap-4 rounded-xl border border-dashed border-white/10 px-4 py-3 cursor-pointer hover:bg-white/5 transition-colors'
                  >
                    <div className='flex items-center gap-3'>
                      <Add01Icon className='size-4' />
                      <div>
                        <div className='text-sm font-medium'>
                          {selectedFileName ??
                            'Selecionar PDF ou arrastar aqui'}
                        </div>
                        <div className='text-xs text-muted-foreground'>
                          Somente PDF
                        </div>
                      </div>
                    </div>

                    {selectedFileName ? (
                      <button
                        type='button'
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedFileName(null);
                          if (fileInputRef.current)
                            fileInputRef.current.value = '';
                        }}
                        className='text-xs text-muted-foreground hover:text-foreground'
                      >
                        Remover
                      </button>
                    ) : (
                      <div className='text-xs text-muted-foreground'>
                        Selecionar
                      </div>
                    )}
                  </div>
                </div>

                <DialogFooter>
                  <Button
                    variant='outline'
                    onClick={() => setOpen(false)}
                    disabled={uploadMutation.isPending}
                    type='button'
                  >
                    Cancelar
                  </Button>
                  <Button disabled={uploadMutation.isPending} type='submit'>
                    {uploadMutation.isPending
                      ? 'Enviando...'
                      : 'Enviar documento'}
                  </Button>
                </DialogFooter>
              </>
            )}
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  );
};
