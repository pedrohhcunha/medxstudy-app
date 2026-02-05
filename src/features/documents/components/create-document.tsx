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

export const CreateDocument = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);

  const uploadMutation = useUploadDocument();

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      await uploadMutation.mutateAsync(file);
      toast.success('Sucesso!', {
        description: 'Documento enviado com sucesso',
      });
      setOpen(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    } catch {
      // Error is handled by api-client toast
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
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
            Selecione um arquivo para enviar. O documento será processado e
            disponibilizado no sistema.
          </DialogDescription>
        </DialogHeader>
        <input
          ref={fileInputRef}
          type='file'
          className='hidden'
          accept='application/pdf'
          onChange={handleFileChange}
          disabled={uploadMutation.isPending}
        />
        <DialogFooter>
          <Button
            variant='outline'
            onClick={() => setOpen(false)}
            disabled={uploadMutation.isPending}
          >
            Cancelar
          </Button>
          <Button onClick={handleClick} disabled={uploadMutation.isPending}>
            {uploadMutation.isPending ? 'Enviando...' : 'Selecionar arquivo'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
