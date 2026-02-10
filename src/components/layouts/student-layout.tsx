import { useEffect, useState } from 'react';
import { NavLink, useLocation, useNavigate, useNavigation } from 'react-router';

import icon from '@/assets/images/medx.png';
import { Button } from '@/components/ui/button';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuItem,
  SidebarProvider,
} from '@/components/ui/sidebar';
import { paths } from '@/config/paths';
import ChatSessionsPanel from '@/features/chats/components/chat-session-panel';
import { SubscriptionActivationReminder } from '@/features/subscriptions/components';
import { useLogout, useUser } from '@/lib/auth';
import {
  needsSubscriptionRedirect,
  useSubscriptionStatus,
} from '@/lib/subscription';
import { cn } from '@/lib/utils';
import { Role } from '@/types/api';
import {
  Calendar01Icon,
  Message01Icon,
  Logout01Icon,
  Settings02Icon,
  DashboardBrowsingIcon,
  NotebookIcon,
  HelpSquareIcon,
} from 'hugeicons-react';
import { useParams } from 'react-router';
import { Link } from '../ui/link';
import NoteSessionsPanel from '@/features/notes/components/note-session-panel';

type SideNavigationItem = {
  name: string;
  to: string;
  icon: (props: React.SVGProps<SVGSVGElement>) => React.ReactNode;
  hidden?: boolean;
  aditionalConponent?: React.ReactNode;
};

const Logo = ({ studentId }: { studentId?: string }) => {
  const href = studentId
    ? paths.student.dashboard.getHref(studentId)
    : paths.home.getHref();
  return (
    <Link className='flex items-center justify-center w-full' to={href}>
      <img className='h-8 w-auto object-contain' src={icon} alt='MedX' />
    </Link>
  );
};

const Progress = () => {
  const { state, location: navigationLocation } = useNavigation();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setProgress(0);
  }, [navigationLocation?.pathname]);

  useEffect(() => {
    if (state === 'loading') {
      const timer = setInterval(() => {
        setProgress((oldProgress) => {
          if (oldProgress === 100) {
            clearInterval(timer);
            return 100;
          }
          const newProgress = oldProgress + 10;
          return newProgress > 100 ? 100 : newProgress;
        });
      }, 300);

      return () => {
        clearInterval(timer);
      };
    }
  }, [state]);

  if (state !== 'loading') {
    return null;
  }

  return (
    <div
      className='fixed left-0 top-0 h-1 bg-primary transition-all duration-75 ease-in-out'
      style={{ width: `${progress}%` }}
    ></div>
  );
};

export function StudentLayout({ children }: { children: React.ReactNode }) {
  const routerLocation = useLocation();
  const { data: user } = useUser();
  const subscription = useSubscriptionStatus(user ?? undefined);
  const navigate = useNavigate();
  const { studentId: studentIdParam } = useParams();
  const logout = useLogout({
    onSuccess: () =>
      navigate(paths.auth.login.getHref(routerLocation.pathname)),
  });

  const settingsPath = studentIdParam
    ? paths.student.settings.getHref(studentIdParam)
    : undefined;

  const needRedirect = needsSubscriptionRedirect(subscription);

  const shouldShowActivationReminder =
    user?.role === Role.STUDENT &&
    settingsPath !== undefined &&
    !subscription.isLoading &&
    needRedirect &&
    routerLocation.pathname !== settingsPath;

  const handleGoToSubscription = () => {
    if (!settingsPath) {
      return;
    }

    navigate(settingsPath, {
      state: {
        redirectTo: `${routerLocation.pathname}${routerLocation.search}`,
      },
    });
  };

  const navigation = [
    {
      name: 'Dashboard',
      to: paths.student.root.getHref(studentIdParam as string),
      icon: DashboardBrowsingIcon,
      hidden: needRedirect,
    },
    {
      name: 'Chats',
      to: paths.student.chat.getHref(studentIdParam as string),
      icon: Message01Icon,
      aditionalConponent: <ChatSessionsPanel />,
      hidden: needRedirect,
    },
    {
      name: 'Notas',
      to: paths.student.notes.getHref(studentIdParam as string),
      icon: NotebookIcon,
      aditionalConponent: <NoteSessionsPanel />,
      hidden: needRedirect,
    },
    {
      name: 'Agenda',
      to: paths.student.schedule.getHref(studentIdParam as string),
      icon: Calendar01Icon,
    },
    {
      name: 'Suporte',
      to: paths.student.support.getHref(studentIdParam as string),
      icon: HelpSquareIcon,
      hidden: needRedirect,
    },
  ].filter(Boolean) as SideNavigationItem[];

  const bottomNavigation = [
    {
      name: 'Configurações',
      to: paths.student.settings.getHref(studentIdParam as string),
      icon: Settings02Icon,
    },
  ];

  const aditionalComponent = navigation.find(
    (item) =>
      (routerLocation.pathname.startsWith(item.to + '/') ||
        routerLocation.pathname === item.to) &&
      item.aditionalConponent,
  )?.aditionalConponent;

  return (
    <div className='relative flex min-h-screen w-full overflow-hidden'>
      <SidebarProvider defaultOpen={true} expandedWidth={!!aditionalComponent}>
        <Sidebar
          collapsible='icon'
          variant='inset'
          className='bg-sidebar p-0 h-screen border-r border-border/40'
          aditionalComponent={aditionalComponent}
        >
          <SidebarHeader className='px-2 pb-8 pt-2 py-4 flex justify-center items-start max-w-[60px]'>
            <Logo studentId={studentIdParam ?? undefined} />
          </SidebarHeader>
          <SidebarContent className='flex flex-col justify-between max-w-[60px]'>
            <SidebarGroup className='px-2'>
              <SidebarGroupContent>
                <SidebarMenu className='gap-2 gap-3'>
                  {navigation.map((item) => (
                    <SidebarMenuItem
                      className='max-w-[60px]'
                      description={item.name}
                      key={item.name}
                      hidden={item.hidden}
                    >
                      <NavLink
                        to={item.to}
                        end
                        className={({ isActive }) =>
                          cn(
                            'relative flex items-center justify-center w-[40px] h-10 p-0 rounded-md transition-colors duration-75',
                            isActive
                              ? 'bg-gradient-to-l from-primary/10 via-primary/5 to-transparent text-primary'
                              : 'hover:text-sidebar-accent-foreground/80 text-muted-foreground',
                          )
                        }
                      >
                        <item.icon className='size-5' />
                      </NavLink>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
            <SidebarFooter className='py-4 px-2 space-y-2 px-2'>
              <SidebarMenu className='gap-2 gap-1'>
                {bottomNavigation.map((item) => (
                  <SidebarMenuItem
                    description={item.name}
                    className='max-w-[60px]'
                    key={item.name}
                  >
                    <NavLink
                      to={item.to}
                      end
                      className={({ isActive }) =>
                        cn(
                          'relative flex items-center justify-center w-[40px] h-10 p-0 rounded-md transition-colors duration-75',
                          isActive
                            ? 'bg-gradient-to-l from-primary/10 via-primary/5 to-transparent text-primary'
                            : 'hover:text-sidebar-accent-foreground/80 text-muted-foreground',
                        )
                      }
                    >
                      <item.icon className='size-5' />
                    </NavLink>
                  </SidebarMenuItem>
                ))}
                <SidebarMenuItem description='Logout' className='self-center'>
                  <Button
                    variant='ghost'
                    size='icon'
                    onClick={() => logout.mutate({})}
                    title='Sair'
                    className='flex items-center justify-center w-[40px] h-10 p-0 rounded-md transition-colors duration-75 hover:text-foreground hover:bg-transparent text-muted-foreground'
                  >
                    <Logout01Icon className='size-4' />
                  </Button>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarFooter>
          </SidebarContent>
        </Sidebar>

        <SidebarInset>
          <Progress />
          <main className='flex-1'>
            {shouldShowActivationReminder ? (
              <div className='flex h-full min-h-[420px] items-center justify-center bg-background p-4'>
                <SubscriptionActivationReminder
                  className='w-full max-w-lg'
                  onActivate={handleGoToSubscription}
                />
              </div>
            ) : (
              children
            )}
          </main>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}
