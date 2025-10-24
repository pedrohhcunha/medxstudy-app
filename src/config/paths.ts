export const paths = {
  home: {
    path: '/',
    getHref: () => '/',
  },

  auth: {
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
    chats: {
      path: 'chat-sessions',
      getHref: () => '/app/chat-sessions',
    },
    chat: {
      path: 'chat',
      getHref: () => '/app/chat',
    },
    chatSession: {
      path: 'chat/:chatSession',
      getHref: (chatSession: string) => `/app/chat/${chatSession}`,
    },
    user: {
      path: 'users/:userId',
      getHref: (userId: string) => `/app/users/${userId}`,
    },
    profile: {
      path: 'profile',
      getHref: () => '/app/profile',
    },
  },
} as const;
