import { DocumentSubject, DocumentType } from '@/types/api';

export const DOCUMENT_TYPE_OPTIONS = [
  { label: 'Prova', value: DocumentType.PROVA },
  { label: 'Livro', value: DocumentType.LIVRO },
  { label: 'Diretriz', value: DocumentType.DIRETRIZ },
  { label: 'Artigo', value: DocumentType.ARTIGO },
  { label: 'Apostila', value: DocumentType.APOSTILA },
  { label: 'Resumo', value: DocumentType.RESUMO },
  { label: 'Protocolo', value: DocumentType.PROTOCOLO },
  { label: 'Aula', value: DocumentType.AULA },
  { label: 'Caso Clinico', value: DocumentType.CASO_CLINICO },
  { label: 'Bula', value: DocumentType.BULA },
] as const;

export const DOCUMENT_SUBJECT_OPTIONS = [
  { label: 'Anatomia', value: DocumentSubject.ANATOMIA },
  { label: 'Fisiologia', value: DocumentSubject.FISIOLOGIA },
  { label: 'Farmacologia', value: DocumentSubject.FARMACOLOGIA },
  { label: 'Patologia', value: DocumentSubject.PATOLOGIA },
  { label: 'Histologia', value: DocumentSubject.HISTOLOGIA },
  { label: 'Bioquimica', value: DocumentSubject.BIOQUIMICA },
  { label: 'Genetica', value: DocumentSubject.GENETICA },
  { label: 'Imunologia', value: DocumentSubject.IMUNOLOGIA },
  { label: 'Parasitologia', value: DocumentSubject.PARASITOLOGIA },
  { label: 'Microbiologia', value: DocumentSubject.MICROBIOLOGIA },
  { label: 'Embriologia', value: DocumentSubject.EMBRIOLOGIA },
  { label: 'Clinica Medica', value: DocumentSubject.CLINICA_MEDICA },
  { label: 'Cirurgia', value: DocumentSubject.CIRURGIA },
  { label: 'Pediatria', value: DocumentSubject.PEDIATRIA },
  { label: 'Ginecologia', value: DocumentSubject.GINECOLOGIA },
  { label: 'Obstetricia', value: DocumentSubject.OBSTETRICIA },
  { label: 'Cardiologia', value: DocumentSubject.CARDIOLOGIA },
  { label: 'Neurologia', value: DocumentSubject.NEUROLOGIA },
  { label: 'Psiquiatria', value: DocumentSubject.PSIQUIATRIA },
  { label: 'Dermatologia', value: DocumentSubject.DERMATOLOGIA },
  { label: 'Infectologia', value: DocumentSubject.INFECTOLOGIA },
  { label: 'Endocrinologia', value: DocumentSubject.ENDOCRINOLOGIA },
  { label: 'Gastroenterologia', value: DocumentSubject.GASTROENTEROLOGIA },
  { label: 'Pneumologia', value: DocumentSubject.PNEUMOLOGIA },
  { label: 'Nefrologia', value: DocumentSubject.NEFROLOGIA },
  { label: 'Hematologia', value: DocumentSubject.HEMATOLOGIA },
  { label: 'Reumatologia', value: DocumentSubject.REUMATOLOGIA },
  { label: 'Oncologia', value: DocumentSubject.ONCOLOGIA },
  { label: 'Ortopedia', value: DocumentSubject.ORTOPEDIA },
  { label: 'Oftalmologia', value: DocumentSubject.OFTALMOLOGIA },
  {
    label: 'Otorrinolaringologia',
    value: DocumentSubject.OTORRINOLARINGOLOGIA,
  },
  { label: 'Geriatria', value: DocumentSubject.GERIATRIA },
  { label: 'Epidemiologia', value: DocumentSubject.EPIDEMIOLOGIA },
  {
    label: 'Medicina Preventiva e Social',
    value: DocumentSubject.MEDICINA_PREVENTIVA,
  },
  {
    label: 'Medicina de Familia e Comunidade',
    value: DocumentSubject.MEDICINA_DE_FAMILIA,
  },
  { label: 'Emergencia', value: DocumentSubject.EMERGENCIA },
  { label: 'Terapia Intensiva', value: DocumentSubject.TERAPIA_INTENSIVA },
  { label: 'Radiologia', value: DocumentSubject.RADIOLOGIA },
  { label: 'Anestesiologia', value: DocumentSubject.ANESTESIOLOGIA },
] as const;

export const DOCUMENT_TYPE_LABELS: Record<DocumentType, string> = {
  [DocumentType.PROVA]: 'Prova',
  [DocumentType.LIVRO]: 'Livro',
  [DocumentType.DIRETRIZ]: 'Diretriz',
  [DocumentType.ARTIGO]: 'Artigo',
  [DocumentType.APOSTILA]: 'Apostila',
  [DocumentType.RESUMO]: 'Resumo',
  [DocumentType.PROTOCOLO]: 'Protocolo',
  [DocumentType.AULA]: 'Aula',
  [DocumentType.CASO_CLINICO]: 'Caso Clinico',
  [DocumentType.BULA]: 'Bula',
};

export const DOCUMENT_SUBJECT_LABELS: Record<DocumentSubject, string> = {
  [DocumentSubject.ANATOMIA]: 'Anatomia',
  [DocumentSubject.FISIOLOGIA]: 'Fisiologia',
  [DocumentSubject.FARMACOLOGIA]: 'Farmacologia',
  [DocumentSubject.PATOLOGIA]: 'Patologia',
  [DocumentSubject.HISTOLOGIA]: 'Histologia',
  [DocumentSubject.BIOQUIMICA]: 'Bioquimica',
  [DocumentSubject.GENETICA]: 'Genetica',
  [DocumentSubject.IMUNOLOGIA]: 'Imunologia',
  [DocumentSubject.PARASITOLOGIA]: 'Parasitologia',
  [DocumentSubject.MICROBIOLOGIA]: 'Microbiologia',
  [DocumentSubject.EMBRIOLOGIA]: 'Embriologia',
  [DocumentSubject.CLINICA_MEDICA]: 'Clinica Medica',
  [DocumentSubject.CIRURGIA]: 'Cirurgia',
  [DocumentSubject.PEDIATRIA]: 'Pediatria',
  [DocumentSubject.GINECOLOGIA]: 'Ginecologia',
  [DocumentSubject.OBSTETRICIA]: 'Obstetricia',
  [DocumentSubject.CARDIOLOGIA]: 'Cardiologia',
  [DocumentSubject.NEUROLOGIA]: 'Neurologia',
  [DocumentSubject.PSIQUIATRIA]: 'Psiquiatria',
  [DocumentSubject.DERMATOLOGIA]: 'Dermatologia',
  [DocumentSubject.INFECTOLOGIA]: 'Infectologia',
  [DocumentSubject.ENDOCRINOLOGIA]: 'Endocrinologia',
  [DocumentSubject.GASTROENTEROLOGIA]: 'Gastroenterologia',
  [DocumentSubject.PNEUMOLOGIA]: 'Pneumologia',
  [DocumentSubject.NEFROLOGIA]: 'Nefrologia',
  [DocumentSubject.HEMATOLOGIA]: 'Hematologia',
  [DocumentSubject.REUMATOLOGIA]: 'Reumatologia',
  [DocumentSubject.ONCOLOGIA]: 'Oncologia',
  [DocumentSubject.ORTOPEDIA]: 'Ortopedia',
  [DocumentSubject.OFTALMOLOGIA]: 'Oftalmologia',
  [DocumentSubject.OTORRINOLARINGOLOGIA]: 'Otorrinolaringologia',
  [DocumentSubject.GERIATRIA]: 'Geriatria',
  [DocumentSubject.EPIDEMIOLOGIA]: 'Epidemiologia',
  [DocumentSubject.MEDICINA_PREVENTIVA]: 'Medicina Preventiva e Social',
  [DocumentSubject.MEDICINA_DE_FAMILIA]: 'Medicina de Familia e Comunidade',
  [DocumentSubject.EMERGENCIA]: 'Emergencia',
  [DocumentSubject.TERAPIA_INTENSIVA]: 'Terapia Intensiva',
  [DocumentSubject.RADIOLOGIA]: 'Radiologia',
  [DocumentSubject.ANESTESIOLOGIA]: 'Anestesiologia',
};

export const getDocumentTypeLabel = (type?: string) => {
  if (!type) return '-';

  return DOCUMENT_TYPE_LABELS[type as DocumentType] || type;
};

export const getDocumentSubjectsLabel = (subjects?: string[]) => {
  if (!subjects || subjects.length === 0) return '-';

  return subjects
    .map(
      (subject) =>
        DOCUMENT_SUBJECT_LABELS[subject as DocumentSubject] || subject,
    )
    .join(', ');
};
