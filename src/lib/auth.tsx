import { useMutation, useQueryClient } from '@tanstack/react-query';
import { configureAuth } from 'react-query-auth';
import { Navigate, useLocation } from 'react-router';
import { z } from 'zod';

import { Spinner } from '@/components/ui/spinner';
import { paths } from '@/config/paths';
import { BRAZILIAN_STATES, type BrazilianStateCode } from '@/lib/states';
import {
  needsSubscriptionRedirect,
  useSubscriptionStatus,
} from '@/lib/subscription';
import { tokenStorage } from '@/lib/token';
import { Role, type AuthResponse, type User } from '@/types/api';

import { api } from './api-client';

const getUser = async (): Promise<User | null> => {
  const token = tokenStorage.getToken();
  if (!token) {
    return null;
  }

  const response = await api.get('/auth/authenticated-user');
  return response.data;
};

const logout = (): Promise<void> => {
  tokenStorage.removeToken();
  return Promise.resolve();
};

export const loginInputSchema = z.object({
  email: z.string().min(1, 'Obrigatório').email('Email inválido'),
  password: z.string().min(1, 'Obrigatório'),
});

export type LoginInput = z.infer<typeof loginInputSchema>;
const loginWithEmailAndPassword = (data: LoginInput): Promise<AuthResponse> => {
  return api.post('/auth/sign-in', data);
};

const authConfig = {
  userFn: getUser,
  loginFn: async (data: LoginInput) => {
    const response = await loginWithEmailAndPassword(data);
    tokenStorage.setToken(response.data?.accessToken ?? '');
    return response.data?.user;
  },
  logoutFn: logout,
  registerFn: () => Promise.resolve(undefined),
};

export const { useUser, useLogin, useLogout, AuthLoader } =
  configureAuth(authConfig);

export const useUpdateAuthenticatedUser = () => {
  const queryClient = useQueryClient();

  return (updatedUser: User) => {
    queryClient.setQueryData(['authenticated-user'], updatedUser);
  };
};

const getStudentIdFromUser = (user?: User | null): string | undefined => {
  if (!user) return undefined;

  const studentField = user.studentId as unknown;

  if (!studentField) {
    return undefined;
  }

  if (typeof studentField === 'string') {
    return studentField;
  }

  if (
    typeof studentField === 'object' &&
    '_id' in (studentField as Record<string, unknown>)
  ) {
    const value = (studentField as Record<string, unknown>)._id;
    if (typeof value === 'string') {
      return value;
    }
  }

  return undefined;
};

export const forgotPasswordInputSchema = z.object({
  email: z.string().min(1, 'Obrigatório').email('Email inválido'),
});

export type ForgotPasswordInput = z.infer<typeof forgotPasswordInputSchema>;

export const useForgotPassword = ({
  onSuccess,
  onError,
}: {
  onSuccess: () => void;
  onError: () => void;
}) => {
  const forgotPassword = useMutation({
    mutationFn: (data: ForgotPasswordInput) => {
      return api.post('/auth/forgot-password', data);
    },
    onSuccess,
    onError,
  });

  return {
    forgotPassword,
  };
};

export const resetPasswordInputSchema = z.object({
  password: z.string().min(6, 'Senha deve ter no mínimo 6 caracteres'),
  confirmPassword: z.string().min(6, 'Senha deve ter no mínimo 6 caracteres'),
});

export type ResetPasswordInput = z.infer<typeof resetPasswordInputSchema>;
export const useResetPassword = ({
  onSuccess,
  onError,
}: {
  onSuccess: () => void;
  onError: () => void;
}) => {
  const resetPassword = useMutation({
    mutationFn: ({
      data,
      token,
    }: {
      data: ResetPasswordInput;
      token: string;
    }) => {
      if (data.password !== data.confirmPassword) {
        throw new Error('Senhas não coincidem');
      }
      return api.post('/auth/reset-password', {
        password: data.password,
        token,
      });
    },
    onSuccess,
    onError,
  });

  return {
    resetPassword,
  };
};

export const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const user = useUser();
  const location = useLocation();

  if (!user.data) {
    return (
      <Navigate to={paths.auth.login.getHref(location.pathname)} replace />
    );
  }

  if (user.data.role === Role.STUDENT) {
    const studentId = getStudentIdFromUser(user.data);
    const target = studentId
      ? paths.student.root.getHref(studentId)
      : paths.auth.login.getHref(location.pathname);

    return <Navigate to={target} replace />;
  }

  return children;
};

export const StudentProtectedRoute = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const { data: user, isLoading } = useUser();
  const location = useLocation();
  const subscription = useSubscriptionStatus(user ?? undefined);

  if (isLoading) {
    return (
      <div className='flex min-h-[300px] items-center justify-center'>
        <Spinner size='lg' />
      </div>
    );
  }

  if (!user) {
    return (
      <Navigate to={paths.auth.login.getHref(location.pathname)} replace />
    );
  }

  if (user.role === Role.ADMINISTRATOR) {
    return <Navigate to={paths.app.root.getHref()} replace />;
  }

  const studentId = getStudentIdFromUser(user);
  if (!studentId) {
    return (
      <Navigate to={paths.auth.login.getHref(location.pathname)} replace />
    );
  }

  const settingsPath = paths.student.settings.getHref(studentId);
  const isOnSettingsRoute = location.pathname === settingsPath;

  if (subscription.isLoading) {
    return (
      <div className='flex min-h-[300px] items-center justify-center'>
        <Spinner size='lg' />
      </div>
    );
  }

  if (!needsSubscriptionRedirect(subscription) && isOnSettingsRoute) {
    const state = (location.state as { redirectTo?: string } | null) ?? null;
    if (state?.redirectTo) {
      return <Navigate to={state.redirectTo} replace />;
    }
  }

  if (user.role === Role.STUDENT && studentId) {
    return children;
  }

  return <Navigate to={paths.auth.login.getHref(location.pathname)} replace />;
};

// Student Signup
export const studentSignUpSchema = z.object({
  fullName: z
    .string()
    .min(3, 'Nome deve ter pelo menos 3 caracteres')
    .max(100, 'Nome deve ter no máximo 100 caracteres'),
  email: z.string().min(1, 'Obrigatório').email('Email inválido'),
  phone: z
    .string()
    .optional()
    .refine(
      (value) => {
        if (!value || value.trim() === '') {
          return true;
        }
        return /^\d+$/.test(value);
      },
      {
        message:
          'Telefone deve conter apenas números (sem parênteses ou hífen)',
      }
    )
    .refine(
      (value) => {
        if (!value || value.trim() === '') {
          return true;
        }
        return value.length >= 10 && value.length <= 11;
      },
      {
        message: 'Telefone deve ter entre 10 e 11 dígitos',
      }
    ),
  password: z
    .string()
    .min(8, 'Senha deve ter no mínimo 8 caracteres')
    .max(50, 'Senha deve ter no máximo 50 caracteres')
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/,
      'A senha deve conter pelo menos uma letra maiúscula, uma minúscula e um número'
    ),
  confirmPassword: z
    .string()
    .min(8, 'Senha deve ter no mínimo 8 caracteres')
    .max(50, 'Senha deve ter no máximo 50 caracteres'),
  university: z
    .string()
    .min(3, 'Faculdade/universidade deve ter no mínimo 3 caracteres')
    .max(150, 'Faculdade/universidade deve ter no máximo 150 caracteres'),
  state: z.enum(
    BRAZILIAN_STATES.map((state) => state.value) as [
      BrazilianStateCode,
      ...BrazilianStateCode[]
    ]
  ),
});

export type StudentSignUpInput = z.infer<typeof studentSignUpSchema>;

export const useStudentSignUp = ({
  onSuccess,
  onError,
}: {
  onSuccess: (user: User | null | undefined) => void;
  onError?: (error: Error) => void;
}) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: StudentSignUpInput): Promise<AuthResponse> => {
      return api.post('/students/register', {
        fullName: data.fullName,
        email: data.email,
        phone: data.phone && data.phone.trim() !== '' ? data.phone : undefined,
        password: data.password,
        university: data.university,
        state: data.state,
      });
    },
    onSuccess: async (response) => {
      tokenStorage.removeToken();
      await queryClient.invalidateQueries({ queryKey: ['authenticated-user'] });
      onSuccess(response.data?.user);
    },
    onError,
  });
};
