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
  }: UploadDocumentOptions): Promise<Document> {
    const form = new FormData();
    form.append('file', file);

    if (title) form.append('title', title);
    if (type) form.append('type', type);
    if (subjects && subjects.length > 0) {
      form.append('subjects', JSON.stringify(subjects));
    }
    if (tags && tags.length > 0) {
      form.append('tags', JSON.stringify(tags));
    }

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
