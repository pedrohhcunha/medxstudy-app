import { useMutation, useQuery } from '@tanstack/react-query';

import { api } from '@/lib/api-client';
import type { User } from '@/types/api';
import { Role } from '@/types/api';
import { tokenStorage } from './token';

export enum SubscriptionStatusEnum {
  Active = 'active',
  Trialing = 'trialing',
  PastDue = 'past_due',
  Canceled = 'canceled',
  Unpaid = 'unpaid',
  Inactive = 'inactive',
  IncompleteExpired = 'incomplete_expired',
}

export type SubscriptionStatusData = {
  status: SubscriptionStatusEnum;
  isTrialPeriod: boolean;
  currentPeriodStart?: string;
  currentPeriodEnd?: string;
  trialStart?: string;
  trialEnd?: string;
  trialDaysRemaining?: number;
  message?: string;
  renewalUrl?: string;
};

export type SubscriptionStatusResponse = {
  message: string;
  data: SubscriptionStatusData;
};

export type CreateCheckoutSessionResponse = {
  message: string;
  data: {
    sessionId: string;
    url: string;
  };
};

export type SubscriptionPlanData = {
  id: string;
  currency: string;
  unit_amount: number;
  interval?: 'month' | 'year' | string;
  nickname: string;
  metadata?: Record<string, string>;
};

export type AvailablePlansResponse = {
  message: string;
  data: SubscriptionPlanData[];
};

export type CreateCustomerPortalSessionResponse = {
  message: string;
  data: {
    url: string;
  };
};

export type CancelSubscriptionResponse = {
  message: string;
  data: {
    subscriptionId: string;
    status: SubscriptionStatusEnum;
    canceledAt?: string;
  };
};

const getSubscriptionStatus = async (): Promise<SubscriptionStatusData> => {
  const token = tokenStorage.getToken();
  if (!token) {
    return {
      status: SubscriptionStatusEnum.Inactive,
      isTrialPeriod: false,
    };
  }

  const response = (await api.get(
    '/subscriptions/status',
  )) as SubscriptionStatusResponse;
  return response.data;
};

const createCheckoutSession = async (
  priceId: string,
): Promise<CreateCheckoutSessionResponse['data']> => {
  const response = (await api.post('/subscriptions/create-checkout-session', {
    priceId,
  })) as CreateCheckoutSessionResponse;
  return response.data;
};

const getAvailablePlans = async (): Promise<SubscriptionPlanData[]> => {
  const response = (await api.get(
    '/subscriptions/plans',
  )) as AvailablePlansResponse;
  return response.data;
};

const createCustomerPortalSession = async (): Promise<
  CreateCustomerPortalSessionResponse['data']
> => {
  const response = (await api.post(
    '/subscriptions/customer-portal',
  )) as CreateCustomerPortalSessionResponse;
  return response.data;
};

const cancelSubscription = async (): Promise<
  CancelSubscriptionResponse['data']
> => {
  const response = (await api.post(
    '/subscriptions/cancel',
  )) as CancelSubscriptionResponse;
  return response.data;
};

export const useSubscriptionStatus = (user?: User | null) => {
  const token = tokenStorage.getToken();

  return useQuery({
    queryKey: ['subscription-status', user?._id],
    queryFn: getSubscriptionStatus,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    retry: 1,
    enabled: !!token && !!user && user.role === Role.STUDENT,
  });
};

export const useAvailablePlans = () => {
  const token = tokenStorage.getToken();

  return useQuery({
    queryKey: ['available-plans'],
    queryFn: getAvailablePlans,
    staleTime: 60 * 60 * 1000,
    gcTime: 60 * 60 * 1000,
    retry: 1,
    enabled: !!token,
  });
};

export const useCreateCheckoutSession = ({
  onRedirect,
}: {
  onRedirect?: (url: string) => void;
} = {}) => {
  return useMutation({
    mutationFn: (priceId: string) => createCheckoutSession(priceId),
    onSuccess: (data) => {
      if (onRedirect) {
        onRedirect(data.url);
        return;
      }

      if (data.url) {
        window.location.href = data.url;
      }
    },
  });
};

export const useCreateCustomerPortalSession = ({
  onRedirect,
}: {
  onRedirect?: (url: string) => void;
} = {}) => {
  return useMutation({
    mutationFn: createCustomerPortalSession,
    onSuccess: (data) => {
      if (onRedirect) {
        onRedirect(data.url);
        return;
      }

      if (data.url) {
        window.location.href = data.url;
      }
    },
  });
};

export const useCancelSubscription = ({
  onSuccess,
}: {
  onSuccess?: () => void;
} = {}) => {
  return useMutation({
    mutationFn: cancelSubscription,
    onSuccess,
  });
};

export const needsSubscriptionRedirect = (
  subscription?: ReturnType<typeof useSubscriptionStatus>,
): boolean => {
  const status = subscription?.data;
  if (!status) {
    return false;
  }

  const now = new Date();
  const currentPeriodEnd = status.currentPeriodEnd
    ? new Date(status.currentPeriodEnd)
    : undefined;
  const trialEnd = status.trialEnd ? new Date(status.trialEnd) : undefined;

  const hasTrialAccess =
    status.status === SubscriptionStatusEnum.Trialing &&
    status.isTrialPeriod &&
    !!status.trialDaysRemaining &&
    status.trialDaysRemaining > 0 &&
    (trialEnd ? trialEnd > now : true);

  const hasActiveSubscription =
    status.status === SubscriptionStatusEnum.Active ||
    (status.status === SubscriptionStatusEnum.Canceled &&
      currentPeriodEnd !== undefined &&
      currentPeriodEnd > now) ||
    hasTrialAccess;

  if (hasActiveSubscription) {
    return false;
  }

  return true;
};

export const hasActiveSubscription = (
  status?: SubscriptionStatusData,
): boolean => {
  if (!status) {
    return false;
  }

  const now = new Date();
  const currentPeriodEnd = status.currentPeriodEnd
    ? new Date(status.currentPeriodEnd)
    : undefined;
  const trialEnd = status.trialEnd ? new Date(status.trialEnd) : undefined;

  if (status.status === SubscriptionStatusEnum.Active) {
    return true;
  }

  if (status.status === SubscriptionStatusEnum.Trialing) {
    if (status.isTrialPeriod && (status.trialDaysRemaining ?? 0) > 0) {
      if (trialEnd) {
        return trialEnd > now;
      }

      return true;
    }
  }

  if (status.status === SubscriptionStatusEnum.Canceled && currentPeriodEnd) {
    return currentPeriodEnd > now;
  }

  return false;
};
