import { api } from './api-client';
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
  onProgress?: (progress: number) => void;
}

export const documentApi = {
  async uploadDocument({ file }: UploadDocumentOptions): Promise<Document> {
    const form = new FormData();
    form.append('file', file);

    const response = await api.post<any, Document>(`/documents`, form, {
      headers: { 'Content-Type': 'multipart/form-data' },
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
