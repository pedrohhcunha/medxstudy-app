export type BaseEntity = {
  _id: string;
  createdAt: string;
};

export type Entity<T> = {
  [K in keyof T]: T[K];
} & BaseEntity;

export type Meta = {
  page: string;
  total: number;
  limit: string;
};

export type DefaultApiResponse<T> = {
  message: string;
  data: T;
};

export type PaginatedApiResponse<T> = {
  message: string;
  data: T;
  metadata: Meta;
};

export type FilterOperators<T> = {
  eq?: T;
  ne?: T;
  gt?: T;
  gte?: T;
  lt?: T;
  lte?: T;
  in?: T[];
  nin?: T[];
  $regex?: string;
  $options?: string;
};

export type FilterValue = string | number | boolean;

export type AuthResponse = {
  message: string;
  data?: Data;
  error?: string;
  statusCode?: number;
};

export type Data = {
  accessToken: string;
  user: User;
};

export enum Role {
  ADMINISTRATOR = 'ADMINISTRATOR',
  USER = 'USER',
  STUDENT = 'STUDENT',
}

export enum UserStatus {
  ACCOUNT_CREATED = 'ACCOUNT_CREATED',
  EMAIL_VALIDATED = 'EMAIL_VALIDATED',
  ONBOARDING_STARTED = 'ONBOARDING_STARTED',
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
}

export enum StudentSemester {
  FIRST = '1º',
  SECOND = '2º',
  THIRD = '3º',
  FOURTH = '4º',
  FIFTH = '5º',
  SIXTH = '6º',
  SEVENTH = '7º',
  EIGHTH = '8º',
  NINTH = '9º',
  TENTH = '10º',
  ELEVENTH = '11º',
  TWELFTH = '12º',
}

export enum DocumentType {
  PROVA = 'Prova',
  LIVRO = 'Livro',
  DIRETRIZ = 'Diretriz',
  ARTIGO = 'Artigo',
  APOSTILA = 'Apostila',
  RESUMO = 'Resumo',
  PROTOCOLO = 'Protocolo',
  AULA = 'Aula',
  CASO_CLINICO = 'Caso Clínico',
  BULA = 'Bula',
}

export enum DocumentSubject {
  ANATOMIA = 'Anatomia',
  FISIOLOGIA = 'Fisiologia',
  FARMACOLOGIA = 'Farmacologia',
  PATOLOGIA = 'Patologia',
  HISTOLOGIA = 'Histologia',
  BIOQUIMICA = 'Bioquímica',
  GENETICA = 'Genética',
  IMUNOLOGIA = 'Imunologia',
  PARASITOLOGIA = 'Parasitologia',
  MICROBIOLOGIA = 'Microbiologia',
  EMBRIOLOGIA = 'Embriologia',
  CLINICA_MEDICA = 'Clínica Médica',
  CIRURGIA = 'Cirurgia',
  PEDIATRIA = 'Pediatria',
  GINECOLOGIA = 'Ginecologia',
  OBSTETRICIA = 'Obstetrícia',
  CARDIOLOGIA = 'Cardiologia',
  NEUROLOGIA = 'Neurologia',
  PSIQUIATRIA = 'Psiquiatria',
  DERMATOLOGIA = 'Dermatologia',
  INFECTOLOGIA = 'Infectologia',
  ENDOCRINOLOGIA = 'Endocrinologia',
  GASTROENTEROLOGIA = 'Gastroenterologia',
  PNEUMOLOGIA = 'Pneumologia',
  NEFROLOGIA = 'Nefrologia',
  HEMATOLOGIA = 'Hematologia',
  REUMATOLOGIA = 'Reumatologia',
  ONCOLOGIA = 'Oncologia',
  ORTOPEDIA = 'Ortopedia',
  OFTALMOLOGIA = 'Oftalmologia',
  OTORRINOLARINGOLOGIA = 'Otorrinolaringologia',
  GERIATRIA = 'Geriatria',
  EPIDEMIOLOGIA = 'Epidemiologia',
  MEDICINA_PREVENTIVA = 'Medicina Preventiva e Social',
  MEDICINA_DE_FAMILIA = 'Medicina de Família e Comunidade',
  EMERGENCIA = 'Emergência',
  TERAPIA_INTENSIVA = 'Terapia Intensiva',
  RADIOLOGIA = 'Radiologia',
  ANESTESIOLOGIA = 'Anestesiologia',
}

export enum DocumentStatus {
  PROCESSING = 'PROCESSING',
  READY = 'READY',
  FAILED = 'FAILED',
}

export type User = Entity<{
  studentId?: Student;
  fullName: string;
  email: string;
  emailConfirmed: boolean;
  role: Role;
  failedLoginAttempts: number;
  lastLogin?: Date;
  lockUntil?: Date;
  avatarUrl?: string;
  status: UserStatus;
}>;

export type Movie = Entity<{
  name: string;
  description: string;
  movieGenre: string;
  trailerLink: string;
  releaseDate: string;
  director: User;
}>;

export enum ChatMode {
  THINK = 'think',
  TEST = 'test',
  SIM = 'sim',
  DEFAULT = 'default',
}

export type ChatSession = Entity<{
  title: string;
  mode: ChatMode;
  lastMessageAt: string;
}>;

export type Note = Entity<{
  title: string;
  content: string;
  createdBy: string;
  parentId?: string;
  children?: string[];

  createdAt: string;
  updatedAt: string;
  deletedAt: string;
}>;

export enum MessageRole {
  User = 'user',
  Assistant = 'assistant',
  System = 'system',
  Tool = 'tool',
}

export type StudentPreferences = {
  emailNotifications: boolean;
  timezone?: string;
  language?: string;
};

export type Document = BaseEntity & {
  fileName: string;
  fileUrl: string;
  fileType: string;
  fileSize: number;
  uploadDate: Date;
  tags: string[];
  status?: DocumentStatus;
  metadata: {
    title?: string;
    type?: DocumentType;
    subjects?: DocumentSubject[];
    contentType?: string;
    topic?: string;
    [key: string]: unknown;
  };
};

export type Message = {
  _id: string;
  content: string;
  role: MessageRole;
  pageRedirect?: { path: string; label: string };
  suggestedActions?: { path: string; label: string }[];
  suggestedReplies?: string[];
  documentIds?: Document[];
  noteIds?: Note[];
  createdAt: string;
};

export type Student = Entity<{
  userId: User;
  university: string;
  phone: string;
  state: string;
  fullName: string;
  preferredName?: string;
  birthDate?: string;
  semester?: StudentSemester;
  preferences: StudentPreferences;
  accountClosureRequestedAt?: Date;
  study?: {
    difficulties?: string;
    objective?: string;
  };
  systemPrompt?: string;
  studyMatrixDocumentId?:
    | string
    | {
        _id: string;
        fileName?: string;
        fileUrl?: string;
      };
  stats?: {
    notesCount: number;
    chatInteractions: number;
    agendaItems: number;
  };
  subscription?: {
    status: string;
    stripeSubscriptionId?: string;
    stripeLink?: string;
  };
}>;

export type ScheduleEvent = Entity<{
  title: string;
  description?: string;
  startTime: string;
  endTime: string;
  googleEventId?: string;
  studentId: string;
  attendees?: string[];
  location?: string;
  createdAt: string;
  updatedAt?: string;
  deletedAt?: string;
}>;

export enum MemoryOrigin {
  CHAT = 'chat',
  NOTE = 'note',
}

export enum MemoryTopic {
  STUDY_DIFFICULTIES = 'study_difficulties',
  STUDY_PREFERENCES = 'study_preferences',
  STUDY_METHODS = 'study_methods',
  STRONG_AREAS = 'strong_areas',
  WEAK_AREAS = 'weak_areas',
}

export type MemorySource = {
  origin: MemoryOrigin;
  id: string;
};

export type MemoryMetadata = {
  source?: MemorySource;
  text?: string;
  originalSource?: string;
};

export type Memory = Entity<{
  studentId: string;
  topic: MemoryTopic;
  resume: string;
  metadata?: MemoryMetadata;
  embedding?: number[];
}>;
