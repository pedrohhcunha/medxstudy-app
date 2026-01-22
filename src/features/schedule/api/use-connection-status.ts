import { queryOptions, useQuery } from '@tanstack/react-query';
import { getConnectionStatus } from './get-connection-status';

export const getConnectionStatusQueryOptions = (studentId?: string) => {
  return queryOptions({
    queryKey: ['google-calendar-status', studentId] as const,
    queryFn: () => getConnectionStatus(studentId),
  });
};

type UseConnectionStatusOptions = {
  studentId?: string;
};

export const useConnectionStatus = ({
  studentId,
}: UseConnectionStatusOptions = {}) => {
  return useQuery({
    queryKey: ['google-calendar-status', studentId] as const,
    queryFn: () => getConnectionStatus(studentId),
  });
};
