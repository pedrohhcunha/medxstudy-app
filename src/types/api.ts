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
  ONBOARDING = 'ONBOARDING',
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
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
  metadata: Record<string, any>;
};

export type Message = {
  _id: string;
  content: string;
  role: MessageRole;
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
  semester?: string;
  preferences: StudentPreferences;
  accountClosureRequestedAt?: Date;
  study?: {
    difficulties?: string;
    objective?: string;
    routine?: string;
  };
  systemPrompt?: string;
  stats?: {
    notesCount: number;
    chatInteractions: number;
    agendaItems: number;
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
  STUDY_ROUTINE = 'study_routine',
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
