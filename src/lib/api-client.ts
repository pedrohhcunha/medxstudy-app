import Axios, { type InternalAxiosRequestConfig } from 'axios';

import { toast } from '@/components/ui/sonner';
import { env } from '@/config/env';
import { tokenStorage } from './token';
import { useMaintenanceStore } from '@/stores/maintenance-store';

function authRequestInterceptor(config: InternalAxiosRequestConfig) {
  if (config.headers) {
    config.headers.Accept = 'application/json';
  }

  const token = tokenStorage.getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
}

export const api = Axios.create({
  baseURL: env.API_URL,
});

api.interceptors.request.use(authRequestInterceptor);
api.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    const message = error.response?.data?.message || error.message;

    if (error.response?.status === 503) {
      useMaintenanceStore.getState().setMaintenance(true);
      return Promise.reject(error);
    } else {
      useMaintenanceStore.getState().setMaintenance(false);
    }

    // Não mostrar toast para erros de autenticação do Google Calendar
    const isGoogleCalendarAuthError =
      error.response?.status === 401 &&
      (message?.includes('Google Calendar') ||
        message?.includes('não conectou') ||
        message?.includes('não conectado'));

    // Não mostrar toast automático para endpoints de registro/login que têm tratamento manual
    const hasManualErrorHandling =
      error.config?.url?.includes('/register') ||
      error.config?.url?.includes('/login') ||
      error.config?.url?.includes('/forgot-password') ||
      error.config?.url?.includes('/reset-password') ||
      error.config?.url?.includes('/auth/authenticated-user');

    if (
      !isGoogleCalendarAuthError &&
      !hasManualErrorHandling &&
      error.response?.status !== 401
    ) {
      toast.error('Erro!', {
        description: message,
      });
    }

    if (error.response?.status === 401 && !isGoogleCalendarAuthError) {
      tokenStorage.removeToken();
    }

    return Promise.reject(error);
  },
);
