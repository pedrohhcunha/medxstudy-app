import { useEffect, useState } from 'react';
import { NavLink, useLocation, useNavigate, useNavigation } from 'react-router';

import icon from '@/assets/images/medx.png';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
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
import { ChatMode, Role } from '@/types/api';
import {
  Calendar01Icon,
  Message01Icon,
  DashboardBrowsingIcon,
  NotebookIcon,
  BrainIcon,
  TextCheckIcon,
  TestTube01Icon,
} from 'hugeicons-react';
import { useParams } from 'react-router';
import { Link } from '../ui/link';
import NoteSessionsPanel from '@/features/notes/components/note-session-panel';
import { NavUser } from './nav-user';
import { useModuleStore, detectModuleFromPath } from '@/stores/module-store';
import { useSessionsPanelStore } from '@/features/chats/stores/sessions-panel-store';

type IconComponent = React.ComponentType<{ className?: string }>;

type SideNavigationItem = {
  name: string;
  to: string;
  icon: IconComponent;
  hidden?: boolean;
  aditionalConponent?: React.ReactNode;
};

type StudyNavigationItem = SideNavigationItem & {
  mode: ChatMode;
  iconColor?: string;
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

const NAV_ITEM_BASE =
  'relative flex items-center group-data-[collapsible=icon]:justify-center gap-2 w-full p-1 py-1.5 group-data-[collapsible=icon]:p-1 rounded-[10px] transition-colors duration-75 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sidebar-ring';

const NAV_ITEM_ACTIVE =
  'bg-gradient-to-l from-primary/10 via-primary/5 to-primary/5 text-primary';

const NAV_ITEM_INACTIVE =
  'hover:text-primary dark:hover:text-sidebar-accent-foreground/80 text-muted-foreground';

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

  const { activeModule, setActiveModule } = useModuleStore();
  const { isOpen: isSessionsPanelOpen, open: openSessionsPanel } =
    useSessionsPanelStore();

  useEffect(() => {
    setActiveModule(detectModuleFromPath(routerLocation.pathname));
  }, [routerLocation.pathname, setActiveModule]);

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

  const navigation: SideNavigationItem[] = [
    {
      name: 'Dashboard',
      to: paths.student.root.getHref(studentIdParam as string),
      icon: DashboardBrowsingIcon,
      hidden: needRedirect,
    },
    {
      name: 'DNX',
      to: `/student/${studentIdParam}/chat/default`,
      icon: Message01Icon,
      aditionalConponent: <ChatSessionsPanel />,
      hidden: needRedirect,
    },
    {
      name: 'Resumos',
      to: paths.student.notes.getHref(studentIdParam as string),
      icon: NotebookIcon,
      aditionalConponent: <NoteSessionsPanel />,
      hidden: needRedirect,
    },
    {
      name: 'Agenda',
      to: paths.student.schedule.getHref(studentIdParam as string),
      icon: Calendar01Icon,
      hidden: needRedirect,
    },
  ];

  const studyNavigation: StudyNavigationItem[] = [
    {
      name: 'Think',
      mode: ChatMode.THINK,
      to: paths.student.chat.getHref(studentIdParam as string, ChatMode.THINK),
      icon: BrainIcon,
      aditionalConponent: <ChatSessionsPanel />,
    },
    {
      name: 'Test',
      mode: ChatMode.TEST,
      to: paths.student.chat.getHref(studentIdParam as string, ChatMode.TEST),
      icon: TextCheckIcon,
      aditionalConponent: <ChatSessionsPanel />,
    },
    {
      name: 'Sim',
      mode: ChatMode.SIM,
      to: paths.student.chat.getHref(studentIdParam as string, ChatMode.SIM),
      icon: TestTube01Icon,
      aditionalConponent: <ChatSessionsPanel />,
    },
  ];

  const allItemsWithAdditional = [...navigation, ...studyNavigation];

  const aditionalComponent = allItemsWithAdditional.find(
    (item) =>
      (routerLocation.pathname.startsWith(item.to + '/') ||
        routerLocation.pathname === item.to) &&
      item.aditionalConponent,
  )?.aditionalConponent;

  const hasAdditional = !!aditionalComponent;
  const isChatRoute = /\/chat\/(default|think|test|sim)/.test(
    routerLocation.pathname,
  );

  useEffect(() => {
    if (hasAdditional) openSessionsPanel();
  }, [routerLocation.pathname, hasAdditional, openSessionsPanel]);

  const showAdditional = isChatRoute
    ? hasAdditional && isSessionsPanelOpen
    : hasAdditional;

  const isNavigationItemActive = (item: SideNavigationItem) => {
    if (item.to === paths.student.root.getHref(studentIdParam as string)) {
      return routerLocation.pathname === item.to;
    }

    return (
      routerLocation.pathname === item.to ||
      routerLocation.pathname.startsWith(item.to + '/')
    );
  };

  return (
    <div
      className='relative flex h-screen w-full overflow-hidden'
      data-module={activeModule ?? undefined}
    >
      <SidebarProvider defaultOpen={true} expandedWidth={showAdditional}>
        <Sidebar
          collapsible='icon'
          variant='inset'
          className='bg-sidebar p-0 h-screen border-r border-border/40'
          aditionalComponent={aditionalComponent}
        >
          <SidebarHeader className='px-2 pt-6 pb-4 group-data-[collapsible=icon]:pt-4 flex justify-center items-start'>
            <Logo studentId={studentIdParam ?? undefined} />
          </SidebarHeader>
          <SidebarContent className='flex flex-col justify-between'>
            <div className='flex flex-col gap-0'>
              <SidebarGroup className='px-2'>
                <SidebarGroupContent>
                  <SidebarMenu className='gap-2'>
                    {navigation.map((item) => {
                      const isActive = isNavigationItemActive(item);

                      return (
                        <SidebarMenuItem
                          description={item.name}
                          key={item.name}
                          hidden={item.hidden}
                        >
                          <NavLink
                            to={item.to}
                            className={cn(
                              NAV_ITEM_BASE,
                              isActive ? NAV_ITEM_ACTIVE : NAV_ITEM_INACTIVE,
                            )}
                          >
                            <item.icon className='size-5' />
                            <span className='group-data-[collapsible=icon]:hidden text-sm'>
                              {item.name}
                            </span>
                          </NavLink>
                        </SidebarMenuItem>
                      );
                    })}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>

              {!needRedirect && (
                <SidebarGroup className='px-2'>
                  <SidebarGroupLabel>Estudo</SidebarGroupLabel>
                  <SidebarGroupContent>
                    <SidebarMenu className='gap-2'>
                      {studyNavigation.map((item) => {
                        const isActive =
                          routerLocation.pathname.startsWith(item.to + '/') ||
                          routerLocation.pathname === item.to;

                        return (
                          <SidebarMenuItem
                            description={item.name}
                            key={item.name}
                          >
                            <NavLink
                              to={item.to}
                              className={cn(
                                NAV_ITEM_BASE,
                                isActive ? NAV_ITEM_ACTIVE : NAV_ITEM_INACTIVE,
                              )}
                            >
                              <item.icon
                                className={cn(
                                  'size-5',
                                  !isActive && item.iconColor,
                                )}
                              />
                              <span className='group-data-[collapsible=icon]:hidden text-sm'>
                                {item.name}
                              </span>
                            </NavLink>
                          </SidebarMenuItem>
                        );
                      })}
                    </SidebarMenu>
                  </SidebarGroupContent>
                </SidebarGroup>
              )}
            </div>

            <SidebarFooter className='py-4 px-2'>
              <NavUser
                user={{
                  fullName: user?.fullName ?? '',
                  email: user?.email ?? '',
                  avatar: user?.avatarUrl,
                }}
                onOpenSettings={() => {
                  if (settingsPath) navigate(settingsPath);
                }}
                onOpenSupport={() => {
                  if (studentIdParam) {
                    navigate(paths.student.support.getHref(studentIdParam));
                  }
                }}
                onLogout={() => logout.mutate({})}
              />
            </SidebarFooter>
          </SidebarContent>
        </Sidebar>

        <SidebarInset>
          <Progress />
          <main className='flex-1 min-h-0 overflow-hidden'>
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
