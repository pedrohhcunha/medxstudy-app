import { QueryClient, useQueryClient } from '@tanstack/react-query';
import { useEffect, useMemo } from 'react';
import { createBrowserRouter, Navigate, useParams } from 'react-router';
import { RouterProvider } from 'react-router/dom';

import { paths } from '@/config/paths';
import { ProtectedRoute, StudentProtectedRoute } from '@/lib/auth';

import {
  default as StudentRoot,
  ErrorBoundary as StudentRootErrorBoundary,
} from './routes/student/root';

import {
  default as AppRoot,
  ErrorBoundary as AppRootErrorBoundary,
} from './routes/app/root';

const convert = (queryClient: QueryClient) => (m: any) => {
  const { clientLoader, clientAction, default: Component, ...rest } = m;
  return {
    ...rest,
    loader: clientLoader?.(queryClient),
    action: clientAction?.(queryClient),
    Component,
  };
};

const StudentHomeRedirect = () => {
  const { studentId } = useParams();

  if (!studentId) {
    return <Navigate to={paths.home.getHref()} replace />;
  }

  return <Navigate to={paths.student.home.getHref(studentId)} replace />;
};

export const createAppRouter = (queryClient: QueryClient) =>
  createBrowserRouter([
    {
      path: paths.home.path,
      lazy: () => import('./routes/landing').then(convert(queryClient)),
    },
    {
      path: '/about',
      lazy: () =>
        import('./routes/landing/legals/about').then((m) => ({
          Component: m.AboutPage,
        })),
    },
    {
      path: '/manifesto',
      lazy: () =>
        import('./routes/landing/legals/manifesto').then((m) => ({
          Component: m.ManifestoPage,
        })),
    },
    {
      path: '/terms',
      element: <Navigate to={paths.documents.termsOfUse.getHref()} replace />,
    },
    {
      path: '/privacy',
      element: (
        <Navigate to={paths.documents.privacyPolicy.getHref()} replace />
      ),
    },
    {
      path: '/policy',
      element: (
        <Navigate to={paths.documents.privacyPolicy.getHref()} replace />
      ),
    },
    {
      path: paths.auth.login.path,
      lazy: () => import('./routes/auth/login').then(convert(queryClient)),
    },
    {
      path: paths.auth.forgotPassword.path,
      lazy: () =>
        import('./routes/auth/forgot-password').then(convert(queryClient)),
    },
    {
      path: paths.auth.resetPassword.path,
      lazy: () =>
        import('./routes/auth/reset-password').then(convert(queryClient)),
    },
    {
      path: paths.auth.register.path,
      lazy: () => import('./routes/auth/register').then(convert(queryClient)),
    },
    {
      path: paths.auth.askEmailConfirmation.path,
      lazy: () =>
        import('./routes/auth/ask-email-confirmation').then(
          convert(queryClient),
        ),
    },
    {
      path: paths.auth.emailConfirmed.path,
      lazy: () =>
        import('./routes/auth/email-confirmed').then(convert(queryClient)),
    },
    {
      path: paths.documents.termsOfUse.path,
      lazy: () =>
        import('./routes/documents/terms-of-use').then(convert(queryClient)),
    },
    {
      path: paths.documents.privacyPolicy.path,
      lazy: () =>
        import('./routes/documents/privacy-policy').then(convert(queryClient)),
    },
    {
      path: paths.documents.cookiePolicy.path,
      lazy: () =>
        import('./routes/documents/cookie-policy').then(convert(queryClient)),
    },
    {
      path: paths.app.root.path,
      element: (
        <ProtectedRoute>
          <AppRoot />
        </ProtectedRoute>
      ),
      ErrorBoundary: AppRootErrorBoundary,
      children: [
        {
          path: paths.app.dashboard.path,
          lazy: () =>
            import('./routes/app/dashboard').then(convert(queryClient)),
        },
        {
          path: paths.app.users.path,
          lazy: () =>
            import('./routes/app/users/users').then(convert(queryClient)),
        },
        {
          path: paths.app.settings.path,
          lazy: () =>
            import('./routes/app/settings').then(convert(queryClient)),
        },
        {
          path: paths.app.students.path,
          lazy: () =>
            import('./routes/app/students').then(convert(queryClient)),
        },
        {
          path: paths.app.faqs.path,
          lazy: () =>
            import('./routes/app/faqs/faqs').then(convert(queryClient)),
        },
        {
          path: paths.app.faq.path,
          lazy: () =>
            import('./routes/app/faqs/faq').then(convert(queryClient)),
        },
        {
          path: paths.app.waitlist.path,
          lazy: () =>
            import('./routes/app/waitlist').then(convert(queryClient)),
        },
        {
          path: paths.app.documents.path,
          lazy: () =>
            import('./routes/app/documents').then(convert(queryClient)),
        },
      ],
    },
    {
      path: paths.student.root.path,
      element: (
        <StudentProtectedRoute>
          <StudentRoot />
        </StudentProtectedRoute>
      ),
      ErrorBoundary: StudentRootErrorBoundary,
      children: [
        {
          path: paths.student.dashboard.path,
          Component: StudentHomeRedirect,
        },
        {
          path: paths.student.chat.path,
          lazy: () =>
            import('./routes/app/chat/chat').then(convert(queryClient)),
        },
        {
          path: paths.student.onboarding.path,
          lazy: () =>
            import('./routes/onboarding/onboarding').then(convert(queryClient)),
        },
        {
          path: paths.student.notes.path,
          lazy: () =>
            import('./routes/student/notes/notes').then(convert(queryClient)),
        },
        {
          path: paths.student.schedule.path,
          lazy: () =>
            import('./routes/student/schedule/schedule-page').then(
              convert(queryClient),
            ),
        },
        {
          path: paths.student.settings.path,
          lazy: () =>
            import('./routes/student/settings').then(convert(queryClient)),
        },
        {
          path: paths.student.support.path,
          lazy: () =>
            import('./routes/student/support').then(convert(queryClient)),
        },
      ],
    },

    {
      path: paths.subscription.paywall.path,
      lazy: () =>
        import('./routes/subscription/paywall').then(convert(queryClient)),
    },
    {
      path: paths.subscription.cancel.path,
      lazy: () =>
        import('./routes/subscription/cancel').then(convert(queryClient)),
    },
    {
      path: paths.subscription.success.path,
      lazy: () =>
        import('./routes/subscription/success').then(convert(queryClient)),
    },
    {
      path: '*',
      lazy: () => import('./routes/not-found').then(convert(queryClient)),
    },
  ]);

export const AppRouter = () => {
  const queryClient = useQueryClient();

  const router = useMemo(() => createAppRouter(queryClient), [queryClient]);

  useEffect(() => {
    let previousLocationKey = `${router.state.location.pathname}${router.state.location.search}${router.state.location.hash}`;

    return router.subscribe((state) => {
      const { pathname, search, hash } = state.location;
      const currentLocationKey = `${pathname}${search}${hash}`;

      if (currentLocationKey === previousLocationKey) {
        return;
      }

      previousLocationKey = currentLocationKey;

      if (hash) {
        return;
      }

      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    });
  }, [router]);

  return <RouterProvider router={router} />;
};
