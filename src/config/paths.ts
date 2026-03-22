import { ChatMode } from '@/types/api';

export const paths = {
  home: {
    path: '/',
    getHref: () => '/',
  },

  auth: {
    register: {
      path: '/auth/register',
      getHref: () => '/auth/register',
    },
    askEmailConfirmation: {
      path: '/auth/ask-email-confirmation',
      getHref: (email?: string | null | undefined) =>
        `/auth/ask-email-confirmation${
          email ? `?email=${encodeURIComponent(email)}` : ''
        }`,
    },
    emailConfirmed: {
      path: '/auth/email-confirmed',
      getHref: () => '/auth/email-confirmed',
    },
    login: {
      path: '/auth/login',
      getHref: (redirectTo?: string | null | undefined) =>
        `/auth/login${
          redirectTo ? `?redirectTo=${encodeURIComponent(redirectTo)}` : ''
        }`,
    },
    forgotPassword: {
      path: '/auth/forgot-password',
      getHref: () => '/auth/forgot-password',
    },
    resetPassword: {
      path: '/auth/reset-password/:token',
      getHref: (token: string) => `/auth/reset-password/${token}`,
    },
  },

  app: {
    root: {
      path: '/app',
      getHref: () => '/app',
    },
    dashboard: {
      path: '',
      getHref: () => '/app',
    },
    movies: {
      path: 'movies',
      getHref: () => '/app/movies',
    },
    // discussion: {
    //   path: 'discussions/:discussionId',
    //   getHref: (id: string) => `/app/discussions/${id}`,
    // },
    users: {
      path: 'users',
      getHref: () => '/app/users',
    },
    user: {
      path: 'users/:userId',
      getHref: (userId: string) => `/app/users/${userId}`,
    },
    settings: {
      path: 'settings',
      getHref: () => '/app/settings',
    },
    students: {
      path: 'students',
      getHref: () => '/app/students',
    },
    faqs: {
      path: 'faqs',
      getHref: () => '/app/faqs',
    },
    faq: {
      path: 'faqs/:faqId',
      getHref: (faqId: string) => `/app/faqs/${faqId}`,
    },
    waitlist: {
      path: 'waitlist',
      getHref: () => '/app/waitlist',
    },
    documents: {
      path: 'documents',
      getHref: () => '/app/documents',
    },
  },

  subscription: {
    paywall: {
      path: '/subscription/paywall',
      getHref: (redirectTo?: string | null | undefined) =>
        `/subscription/paywall${
          redirectTo ? `?redirectTo=${encodeURIComponent(redirectTo)}` : ''
        }`,
    },
    cancel: {
      path: '/subscription/cancel',
      getHref: () => '/subscription/cancel',
    },
    success: {
      path: '/subscription/success',
      getHref: (sessionId?: string) =>
        `/subscription/success${sessionId ? `?session_id=${sessionId}` : ''}`,
    },
  },

  documents: {
    termsOfUse: {
      path: '/terms-of-use',
      getHref: () => '/terms-of-use',
    },
    privacyPolicy: {
      path: '/privacy-policy',
      getHref: () => '/privacy-policy',
    },
    cookiePolicy: {
      path: '/cookie-policy',
      getHref: () => '/cookie-policy',
    },
  },

  student: {
    root: {
      path: '/student/:studentId',
      getHref: (studentId: string) => `/student/${studentId}`,
    },
    home: {
      getHref: (studentId: string) => `/student/${studentId}/chat/default`,
    },
    dashboard: {
      path: '',
      getHref: (studentId: string) => `/student/${studentId}/chat/default`,
    },
    chats: {
      path: 'chat-sessions',
      getHref: (studentId: string) => `/student/${studentId}/chat-sessions`,
    },
    chat: {
      path: 'chat/:mode/:sessionId?',
      getHref: (
        studentId: string,
        mode: ChatMode = ChatMode.DEFAULT,
        sessionId?: string,
        noteId?: string,
      ) => {
        const base = sessionId
          ? `/student/${studentId}/chat/${mode}/${sessionId}`
          : `/student/${studentId}/chat/${mode}`;
        return noteId ? `${base}?noteId=${encodeURIComponent(noteId)}` : base;
      },
    },
    settings: {
      path: 'settings',
      getHref: (studentId: string) => `/student/${studentId}/settings`,
    },
    support: {
      path: 'support',
      getHref: (studentId: string) => `/student/${studentId}/support`,
    },
    notes: {
      path: 'notes/:noteId?',
      getHref: (studentId: string, noteId?: string) =>
        noteId
          ? `/student/${studentId}/notes/${noteId}`
          : `/student/${studentId}/notes`,
    },
    schedule: {
      path: 'schedule',
      getHref: (studentId: string) => `/student/${studentId}/schedule`,
    },
    onboarding: {
      path: 'onboarding',
      getHref: (studentId: string) => `/student/${studentId}/onboarding`,
    },
  },
} as const;
