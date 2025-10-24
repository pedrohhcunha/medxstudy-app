import { useMutation, useQueryClient } from '@tanstack/react-query';
import { configureAuth } from 'react-query-auth';
import { Navigate, useLocation } from 'react-router';
import { z } from 'zod';

import { paths } from '@/config/paths';
import { tokenStorage } from '@/lib/token';
import { Role, type AuthResponse, type User } from '@/types/api';
import { BRAZILIAN_STATES, type BrazilianStateCode } from '@/lib/states';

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

  console.log(user.data);

  if (!user.data) {
    return (
      <Navigate to={paths.auth.login.getHref(location.pathname)} replace />
    );
  }

  if (user.data.role === Role.STUDENT) {
    return (
      <Navigate
        to={paths.student.root.getHref(
          user.data.studentId?.id.toString() ?? ''
        )}
        replace
      />
    );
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

  if (isLoading) {
    return <div>Carregando...</div>;
  }

  if (!user) {
    return (
      <Navigate to={paths.auth.login.getHref(location.pathname)} replace />
    );
  }

  if (user.role === Role.ADMINISTRATOR) {
    return <Navigate to={paths.app.root.getHref()} replace />;
  }

  if (user.role === Role.STUDENT && user.studentId) {
    return children;
  }

  return <Navigate to={paths.auth.login.getHref(location.pathname)} replace />;
};

// Student Signup
export const studentSignUpSchema = z.object({
  fullName: z
    .string()
    .min(3, 'Nome deve ter pelo menos 3 caracteres')
    .max(255, 'Nome muito longo'),
  email: z.string().min(1, 'Obrigatório').email('Email inválido'),
  password: z
    .string()
    .min(8, 'Senha deve ter no mínimo 8 caracteres')
    .max(255, 'Senha muito longa')
    .regex(/[A-Z]/, 'Senha deve conter pelo menos uma letra maiúscula')
    .regex(/[a-z]/, 'Senha deve conter pelo menos uma letra minúscula')
    .regex(/\d/, 'Senha deve conter pelo menos um número'),
  course: z
    .string()
    .min(2, 'Curso deve ter no mínimo 2 caracteres')
    .max(100, 'Curso deve ter no máximo 100 caracteres'),
  semester: z
    .string()
    .min(1, 'Semestre deve ter no mínimo 1 caractere')
    .max(20, 'Semestre deve ter no máximo 20 caracteres'),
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
  onSuccess: () => void;
  onError?: (error: Error) => void;
}) => {
  return useMutation({
    mutationFn: (data: StudentSignUpInput): Promise<AuthResponse> => {
      return api.post('/students/register', {
        fullName: data.fullName,
        email: data.email,
        password: data.password,
        course: data.course,
        semester: data.semester,
        state: data.state,
      });
    },
    onSuccess: async (response) => {
      const token = response.data?.accessToken;
      if (token) {
        tokenStorage.setToken(token);
      }
      onSuccess();
    },
    onError,
  });
};
