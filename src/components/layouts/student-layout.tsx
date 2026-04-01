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
import { Button } from '@/components/ui/button';
import { paths } from '@/config/paths';
import ChatSessionsPanel from '@/features/chats/components/chat-session-panel';
import { useLogout, useUser } from '@/lib/auth';
import { tokenStorage } from '@/lib/token';
import {
  needsSubscriptionRedirect,
  useSubscriptionStatus,
} from '@/lib/subscription';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/use-mobile';
import { ChatMode, UserStatus } from '@/types/api';
import {
  ArrowLeft01Icon,
  Calendar01Icon,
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
import { useQueryClient } from '@tanstack/react-query';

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

const DnxNavIcon = ({ className }: { className?: string }) => (
  <img
    src='/medxstudy-dnx-icons/DNX ICON_Science Blue.svg'
    alt='DNX'
    className={className}
    draggable={false}
  />
);

const Logo = ({ studentId }: { studentId?: string }) => {
  const href = studentId
    ? paths.student.home.getHref(studentId)
    : paths.home.getHref();
  return (
    <Link className='flex items-center justify-center w-full' to={href}>
      <img className='h-8 w-auto object-contain' src={icon} alt='MedXStudy' />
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
  const queryClient = useQueryClient();
  const { studentId: studentIdParam } = useParams();
  const logout = useLogout({
    onSuccess: () => {
      tokenStorage.removeToken();
      queryClient.setQueryData(['authenticated-user'], null);
      queryClient.clear();
      navigate(paths.auth.login.getHref(routerLocation.pathname), {
        replace: true,
      });
    },
  });

  const { activeModule, setActiveModule } = useModuleStore();
  const isMobile = useIsMobile();
  const {
    isOpen: isSessionsPanelOpen,
    open: openSessionsPanel,
    close: closeSessionsPanel,
  } = useSessionsPanelStore();

  useEffect(() => {
    setActiveModule(detectModuleFromPath(routerLocation.pathname));
  }, [routerLocation.pathname, setActiveModule]);

  const isOnboardingUser = user?.status === UserStatus.ONBOARDING_STARTED;

  const settingsPath = studentIdParam
    ? `${paths.student.settings.getHref(studentIdParam)}${
        isOnboardingUser ? '?onboardingSettings=1' : ''
      }`
    : undefined;
  const onboardingPath = studentIdParam
    ? paths.student.home.getHref(studentIdParam)
    : undefined;

  const needRedirect = needsSubscriptionRedirect(subscription);

  const navigation: SideNavigationItem[] = [
    {
      name: 'DNX',
      to: paths.student.home.getHref(studentIdParam as string),
      icon: DnxNavIcon,
      aditionalConponent: <ChatSessionsPanel />,
      hidden: needRedirect || isOnboardingUser,
    },
    {
      name: 'Notes',
      to: paths.student.notes.getHref(studentIdParam as string),
      icon: NotebookIcon,
      aditionalConponent: <NoteSessionsPanel />,
      hidden: needRedirect || isOnboardingUser,
    },
    {
      name: 'Agenda',
      to: paths.student.schedule.getHref(studentIdParam as string),
      icon: Calendar01Icon,
      hidden: needRedirect || isOnboardingUser,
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

  useEffect(() => {
    if (isMobile) {
      closeSessionsPanel();
      return;
    }

    if (hasAdditional) {
      openSessionsPanel();
      return;
    }

    closeSessionsPanel();
  }, [
    routerLocation.pathname,
    hasAdditional,
    openSessionsPanel,
    closeSessionsPanel,
    isMobile,
  ]);

  const showAdditional = hasAdditional && isSessionsPanelOpen;

  const isNavigationItemActive = (item: SideNavigationItem) => {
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
      <SidebarProvider defaultOpen={!isMobile} expandedWidth={showAdditional}>
        <Sidebar
          collapsible='icon'
          variant='inset'
          className='bg-sidebar p-0 h-screen'
          aditionalComponent={aditionalComponent}
          secondaryOpen={isSessionsPanelOpen}
          onSecondaryOpenChange={(open) => {
            if (open) {
              openSessionsPanel();
              return;
            }

            closeSessionsPanel();
          }}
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

              {isOnboardingUser && onboardingPath && (
                <SidebarGroup className='px-2'>
                  <SidebarGroupContent>
                    <SidebarMenu className='gap-2'>
                      <SidebarMenuItem description='Voltar ao onboarding'>
                        <Button
                          type='button'
                          size='sm'
                          className='w-full cursor-pointer justify-start group-data-[collapsible=icon]:justify-center'
                          onClick={() => navigate(onboardingPath)}
                          leftIcon={<ArrowLeft01Icon className='size-5' />}
                        >
                          <span className='group-data-[collapsible=icon]:hidden text-sm'>
                            Voltar ao onboarding
                          </span>
                        </Button>
                      </SidebarMenuItem>
                    </SidebarMenu>
                  </SidebarGroupContent>
                </SidebarGroup>
              )}

              {!needRedirect && !isOnboardingUser && (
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
                hideSupport={isOnboardingUser}
              />
            </SidebarFooter>
          </SidebarContent>
        </Sidebar>

        <SidebarInset>
          <Progress />
          <main className='flex-1 min-h-0 overflow-hidden'>{children}</main>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}
