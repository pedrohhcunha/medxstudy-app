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
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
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
  aditionalPath?: string;
  icon: (props: React.SVGProps<SVGSVGElement>) => React.ReactNode;
  hidden?: boolean;
  aditionalConponent?: React.ReactNode;
  children?: { name: string; to: string }[];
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

  const chatBasePath = studentIdParam
    ? `/student/${studentIdParam}/chat`
    : paths.home.getHref();

  const navigation = [
    {
      name: 'Dashboard',
      to: paths.student.root.getHref(studentIdParam as string),
      icon: DashboardBrowsingIcon,
      hidden: needRedirect,
    },
    {
      name: 'Chats',
      to: chatBasePath,
      aditionalPath: 'default',
      icon: Message01Icon,
      aditionalConponent: <ChatSessionsPanel />,
      hidden: needRedirect,
      children: [
        {
          name: 'Sim',
          to: paths.student.chat.getHref(
            studentIdParam as string,
            ChatMode.SIM,
          ),
        },
        {
          name: 'Think',
          to: paths.student.chat.getHref(
            studentIdParam as string,
            ChatMode.THINK,
          ),
        },
        {
          name: 'Test',
          to: paths.student.chat.getHref(
            studentIdParam as string,
            ChatMode.TEST,
          ),
        },
      ],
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

  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({});

  // open a group automatically when current route is inside it
  useEffect(() => {
    const newState: Record<string, boolean> = {};
    navigation.forEach((item) => {
      if (item.children && item.children.length > 0) {
        newState[item.name] = routerLocation.pathname.startsWith(item.to);
      }
    });
    setOpenGroups((prev) => ({ ...newState, ...prev }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [routerLocation.pathname]);

  const toggleGroup = (name: string) => {
    setOpenGroups((s) => ({ ...s, [name]: !s[name] }));
  };

  return (
    <div className='relative flex min-h-screen w-full overflow-hidden'>
      <SidebarProvider defaultOpen={true} expandedWidth={!!aditionalComponent}>
        <Sidebar
          collapsible='icon'
          variant='inset'
          className='bg-sidebar p-0 h-screen border-r border-border/40'
          aditionalComponent={aditionalComponent}
        >
          <SidebarHeader className='px-2 pb-8 pt-2 py-4 flex justify-center items-start'>
            <Logo studentId={studentIdParam ?? undefined} />
          </SidebarHeader>
          <SidebarContent className='flex flex-col justify-between '>
            <SidebarGroup className='px-2'>
              <SidebarGroupContent>
                <SidebarMenu className='gap-3'>
                  {navigation.map((item) => {
                    if (item.children && item.children.length > 0) {
                      const isOpen = !!openGroups[item.name];

                      return (
                        <SidebarMenuItem
                          description={item.name}
                          key={item.name}
                          hidden={item.hidden}
                        >
                          <div className='w-full'>
                            <NavLink
                              to={
                                item.to +
                                (item.aditionalPath
                                  ? `/${item.aditionalPath}`
                                  : '')
                              }
                              className={({ isActive }) =>
                                cn(
                                  'relative flex items-center justify-start gap-3 h-10 px-3 rounded-md transition-colors duration-75 w-full',
                                  isActive
                                    ? 'bg-gradient-to-l from-primary/10 via-primary/5 to-transparent text-primary'
                                    : 'hover:text-sidebar-accent-foreground/80 text-muted-foreground',
                                )
                              }
                            >
                              <item.icon className='size-5' />
                              <span className='text-sm'>{item.name}</span>
                              <svg
                                onClick={(e) => {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  toggleGroup(item.name);
                                }}
                                className={cn(
                                  'ml-auto size-4 transition-transform duration-150',
                                  isOpen ? 'rotate-90' : '',
                                )}
                                viewBox='0 0 24 24'
                                fill='none'
                                stroke='currentColor'
                                strokeWidth='2'
                                strokeLinecap='round'
                                strokeLinejoin='round'
                              >
                                <path d='M9 18l6-6-6-6' />
                              </svg>
                            </NavLink>
                            {isOpen && (
                              <div className='mt-1'>
                                <SidebarMenuSub>
                                  {item.children.map((child) => (
                                    <SidebarMenuSubItem key={child.name}>
                                      <SidebarMenuSubButton asChild>
                                        <NavLink
                                          to={child.to}
                                          end
                                          className={({ isActive }) =>
                                            cn(
                                              'text-sm block w-full px-2 py-1 rounded-md',
                                              isActive
                                                ? 'text-primary font-medium'
                                                : 'text-muted-foreground hover:text-sidebar-accent-foreground/80',
                                            )
                                          }
                                        >
                                          <span>{child.name}</span>
                                        </NavLink>
                                      </SidebarMenuSubButton>
                                    </SidebarMenuSubItem>
                                  ))}
                                </SidebarMenuSub>
                              </div>
                            )}
                          </div>
                        </SidebarMenuItem>
                      );
                    }

                    return (
                      <SidebarMenuItem
                        description={item.name}
                        key={item.name}
                        hidden={item.hidden}
                      >
                        <NavLink
                          to={item.to}
                          end
                          className={({ isActive }) =>
                            cn(
                              'relative flex items-center justify-start gap-3 h-10 px-3 rounded-md transition-colors duration-75 w-full',
                              isActive
                                ? 'bg-gradient-to-l from-primary/10 via-primary/5 to-transparent text-primary'
                                : 'hover:text-sidebar-accent-foreground/80 text-muted-foreground',
                            )
                          }
                        >
                          <item.icon className='size-5' />
                          <span className='text-sm'>{item.name}</span>
                        </NavLink>
                      </SidebarMenuItem>
                    );
                  })}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
            <SidebarFooter className='py-4 px-2 space-y-2'>
              <SidebarMenu className='gap-2'>
                {bottomNavigation.map((item) => (
                  <SidebarMenuItem description={item.name} key={item.name}>
                    <NavLink
                      to={item.to}
                      end
                      className={({ isActive }) =>
                        cn(
                          'relative flex items-center justify-start gap-3 h-10 px-3 rounded-md transition-colors duration-75 w-full',
                          isActive
                            ? 'bg-gradient-to-l from-primary/10 via-primary/5 to-transparent text-primary'
                            : 'hover:text-sidebar-accent-foreground/80 text-muted-foreground',
                        )
                      }
                    >
                      <item.icon className='size-5' />
                      <span className='text-sm'>{item.name}</span>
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
