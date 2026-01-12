import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api-client";
import type { DefaultApiResponse, Note } from "@/types/api";

type CreateNoteData = {
  title: string;
  content?: string;
}

export const useCreateNote = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async ({ title, content }: CreateNoteData) => {
      const response = await api.post<any, DefaultApiResponse<Note>>("/notes", {
        title,
        ...(content !== undefined && { content }),
      });

      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["student-notes"],
      })
    }
  })
};
