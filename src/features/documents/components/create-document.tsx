import { Add01Icon } from 'hugeicons-react';
import { useRef, useState } from 'react';
import { toast } from '@/components/ui/sonner';
import axios from 'axios';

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
import {
  DOCUMENT_SUBJECT_OPTIONS,
  DOCUMENT_TYPE_OPTIONS,
} from '../lib/constants';

export const createDocumentInputSchema = z.object({
  title: z.string().optional(),
  type: z.string().optional(),
  subjects: z.array(z.string()).optional(),
  tags: z.string().optional(),
});

export const CreateDocument = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);

  const uploadMutation = useUploadDocument();
  const [selectedFileName, setSelectedFileName] = useState<string | null>(null);

  const getUploadErrorMessage = (error: unknown) => {
    if (axios.isAxiosError(error)) {
      if (!error.response) {
        return 'Falha de rede durante o envio. Verifique sua conexao e tente novamente.';
      }

      const message = error.response.data?.message;
      if (Array.isArray(message)) {
        return message.join(' ');
      }

      if (typeof message === 'string') {
        return message;
      }
    }

    return 'Nao foi possivel enviar o arquivo. Tente novamente.';
  };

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
            Preencha os campos e selecione um arquivo suportado. O documento
            sera processado e disponibilizado no sistema.
          </DialogDescription>
        </DialogHeader>
        <div>
          <Form
            schema={createDocumentInputSchema}
            onSubmit={async (values) => {
              const file = fileInputRef.current?.files?.[0];
              if (!file) {
                toast.error('Selecione um arquivo antes de enviar.');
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
                  type: values.type,
                  subjects: values.subjects,
                  tags: tagsArray,
                });

                toast.success('Upload concluido!', {
                  description:
                    'Documento enviado. A IA esta processando o arquivo.',
                });
                setOpen(false);
                if (fileInputRef.current) fileInputRef.current.value = '';
                setSelectedFileName(null);
              } catch (error) {
                toast.error('Falha no upload', {
                  description: getUploadErrorMessage(error),
                });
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
                    <FormLabel>Tipo</FormLabel>
                    <FormControl>
                      <Select
                        registration={methods.register('type')}
                        options={DOCUMENT_TYPE_OPTIONS as any}
                        placeholder='Selecione o tipo'
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>

                  <FormItem>
                    <FormLabel>Assunto principal</FormLabel>
                    <FormControl>
                      <Select
                        registration={methods.register('subjects.0')}
                        options={DOCUMENT_SUBJECT_OPTIONS as any}
                        placeholder='Selecione o assunto'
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
                    accept='application/pdf,text/plain,text/csv,text/markdown,text/x-markdown,audio/*'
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
                            'Selecionar arquivo ou arrastar aqui'}
                        </div>
                        <div className='text-xs text-muted-foreground'>
                          PDF, TXT, CSV, Markdown e Audio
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
