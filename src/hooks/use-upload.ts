import { useState } from 'react';

import { uploadApi } from '@/lib/upload';

interface UseUploadOptions {
  isPublic?: boolean;
  onSuccess?: (url: string) => void;
  onError?: (error: Error) => void;
}

interface UseUploadReturn {
  uploadFile: (file: File) => Promise<string>;
  isUploading: boolean;
  progress: number;
  error: Error | null;
  previewUrl: string | null;
  reset: () => void;
}

export const useUpload = ({
  isPublic = false,
  onSuccess,
  onError,
}: UseUploadOptions = {}): UseUploadReturn => {
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<Error | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const reset = () => {
    setIsUploading(false);
    setProgress(0);
    setError(null);
    if (previewUrl) {
      uploadApi.revokeObjectUrl(previewUrl);
      setPreviewUrl(null);
    }
  };

  const uploadFile = async (file: File): Promise<string> => {
    try {
      // Validate the file if it's an image
      const validation = uploadApi.validateImage(file);
      if (!validation.isValid) {
        throw new Error(validation.error);
      }

      // Create preview URL
      const objectUrl = uploadApi.createObjectUrl(file);
      setPreviewUrl(objectUrl);

      setIsUploading(true);
      setError(null);
      setProgress(0);

      const url = await uploadApi.uploadFile({
        file,
        isPublic,
        onProgress: (progress) => {
          setProgress(progress);
        },
      });

      onSuccess?.(url);
      return url;
    } catch (err) {
      const error =
        err instanceof Error ? err : new Error('Failed to upload file');
      setError(error);
      onError?.(error);
      throw error;
    } finally {
      setIsUploading(false);
    }
  };

  return {
    uploadFile,
    isUploading,
    progress,
    error,
    previewUrl,
    reset,
  };
};
