import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api-client';
import { OnboardStep } from './use-proccess-step';

type OnboardingResponse = {
  student?: Record<string, any> | null;
  step?: OnboardStep | null;
};

const fetchOnboarding = async (): Promise<OnboardingResponse> => {
  const res = await api.get('/onboarding/get-onboarding');
  console.log('🚀 ~ fetchOnboarding ~ res:', res);
  return res as OnboardingResponse;
};

export const useOnboarding = () => {
  return useQuery({
    queryKey: ['onboarding'],
    queryFn: fetchOnboarding,
    staleTime: 1000 * 60 * 5, // 5 minutes
    retry: 1,
  });
};
