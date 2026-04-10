import { api } from './api-client';
import { uploadApi } from './upload';
import type { PaginatedApiResponse } from '@/types/api';
import type { Document } from '@/types/api';

export function sanitizeFileName(fileName: string): string {
  return fileName
    .replace(/\s+/g, '-')
    .replace(/[^a-zA-Z0-9\-_.]/g, '')
    .toLowerCase()
    .replace(/(.+)\.(.+)$/, `$1-${Date.now()}.$2`);
}

interface UploadDocumentOptions {
  file: File;
  title?: string;
  type?: string;
  subjects?: string[];
  tags?: string[];
  onProgress?: (progress: number) => void;
}

export const documentApi = {
  async uploadDocument({
    file,
    title,
    type,
    subjects,
    tags,
    onProgress,
  }: UploadDocumentOptions): Promise<Document> {
    const fileUrl = await uploadApi.uploadFile({
      file,
      onProgress,
    });

    const response = await api.post<any, Document>(`/documents`, {
      fileUrl,
      fileName: file.name,
      mimetype: file.type,
      size: file.size,
      ...(title && { title }),
      ...(type && { type }),
      ...(subjects && subjects.length > 0 && { subjects }),
      ...(tags && tags.length > 0 && { tags }),
    });

    return response;
  },

  async getDocument({ id }: { id: string }): Promise<Document> {
    const response = await api.get<any, Document>(`/documents/${id}`);

    return response;
  },

  async listDocuments({
    page = 1,
    filters = '',
    limit = 10,
    search,
  }: {
    page?: number;
    filters?: string;
    limit?: number;
    search?: string;
  }): Promise<PaginatedApiResponse<Document[]>> {
    const response = await api.get<any, PaginatedApiResponse<Document[]>>(
      `/documents`,
      {
        params: {
          page,
          limit,
          ...(filters && { filters }),
          ...(search && { search }),
        },
      },
    );
    return response;
  },

  async deleteDocument({ id }: { id: string }): Promise<void> {
    await api.delete(`/documents/${id}`);
  },
};
