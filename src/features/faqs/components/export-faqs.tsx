import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ExportDialog } from '@/components/ui/export/export-dialog';
import { useGetFaqExportFields, exportFaqs } from '../api/export-faqs';
import { type ExportFormat } from '@/types/export';
import { toast } from '@/components/ui/sonner';
import { useSearchParams } from 'react-router';
import { Database01Icon } from 'hugeicons-react';

export function ExportFaqs() {
  const [isOpen, setIsOpen] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [searchParams] = useSearchParams();
  const search = searchParams.get('search') || '';
  const filters = searchParams.get('filters')
    ? JSON.parse(searchParams.get('filters')!)
    : undefined;

  const { data: fields, isError } = useGetFaqExportFields({});

  const handleExport = async (
    selectedFields: string[],
    format: ExportFormat,
  ) => {
    try {
      setIsExporting(true);
      const response = await exportFaqs({
        selectedFields,
        format,
        search,
        filters,
      });

      window.open(response.data.fileUrl, '_blank');
      setIsOpen(false);
      toast.success('Sucesso!', {
        description: 'Arquivo de exportação gerado com sucesso',
      });
    } catch {
      toast.error('Erro!', {
        description: 'Não foi possível gerar o arquivo de exportação',
      });
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <>
      <Button
        variant='secondary'
        onClick={() => setIsOpen(true)}
        leftIcon={<Database01Icon className='size-4' />}
      >
        Exportar
      </Button>

      {!isError && fields && (
        <ExportDialog
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          title='Exportar FAQs'
          description='Selecione os campos que deseja exportar e o formato do arquivo. Se nenhum campo for selecionado, todos os campos serão exportados.'
          fields={fields.data}
          onExport={handleExport}
          isLoading={isExporting}
        />
      )}
    </>
  );
}
