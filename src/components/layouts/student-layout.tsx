import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ChevronDownIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { NavLink, useLocation, useNavigate, useNavigation } from 'react-router';

import logo from '@/assets/images/medx-vertical.png';
import icon from '@/assets/images/medx.png';
import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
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
import { SubscriptionActivationReminder } from '@/features/subscriptions/components';
import { useLogout, useUser } from '@/lib/auth';
import {
  needsSubscriptionRedirect,
  useSubscriptionStatus,
} from '@/lib/subscription';
import {
  cn,
  getFirstAndLastWord,
  getInitials,
  getRoleLabel,
} from '@/lib/utils';

import { Link } from '../ui/link';
import { SidebarAutoExpander } from './sidebar-auto-expander';

import { MotivationalQuoteCard } from '@/features/motivational-quote';
import { Role } from '@/types/api';
import {
  ChatBotIcon,
  HelpCircleIcon,
  LayoutGridIcon,
  Logout01Icon,
  Notebook01Icon,
  Settings02Icon,
} from 'hugeicons-react';
import { useParams } from 'react-router';

type SideNavigationSubItem = {
  name: string;
  to: string;
};

type SideNavigationItem = {
  name: string;
  to?: string;
  icon: (props: React.SVGProps<SVGSVGElement>) => React.ReactNode;
  subItems?: SideNavigationSubItem[];
  hidden?: boolean;
};

const Logo = () => {
  return (
    <Link
      className='flex items-center justify-center w-full'
      to={paths.home.getHref()}
    >
      <img
        className='h-8 w-auto object-contain hidden group-data-[collapsible=icon]:block'
        src={icon}
        alt='Epicora'
      />
      <img
        className='h-8 w-auto object-contain group-data-[collapsible=icon]:hidden'
        src={logo}
        alt='Epicora'
      />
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
  const shouldShowActivationReminder =
    user?.role === Role.STUDENT &&
    settingsPath !== undefined &&
    !subscription.isLoading &&
    needsSubscriptionRedirect(subscription) &&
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
      icon: LayoutGridIcon,
    },
    {
      name: 'Chats',
      to: paths.student.chats.getHref(studentIdParam as string),
      icon: ChatBotIcon,
    },
    {
      name: 'Notas',
      to: paths.student.notes.getHref(studentIdParam as string),
      icon: Notebook01Icon,
    },
    {
      name: 'Chats',
      to: paths.student.chats.getHref(studentIdParam as string),
      icon: ChatBotIcon,
    },
    {
      name: 'Suporte',
      to: paths.student.support.getHref(studentIdParam as string),
      icon: HelpCircleIcon,
    },
  ].filter(Boolean) as SideNavigationItem[];

  const bottomNavigation = [
    {
      name: 'Configurações',
      to: paths.student.settings.getHref(studentIdParam as string),
      icon: Settings02Icon,
    },
  ];

  const isSubItemActive = (subItems: SideNavigationSubItem[]) => {
    return subItems.some((sub) => routerLocation.pathname === sub.to);
  };

  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    navigation.forEach((item) => {
      if (item.subItems) {
        initial[item.name] = isSubItemActive(item.subItems);
      }
    });
    return initial;
  });

  useEffect(() => {
    // Atualiza os menus abertos
    navigation.forEach((item) => {
      if (item.subItems && isSubItemActive(item.subItems)) {
        setOpenMenus((prev) => ({ ...prev, [item.name]: true }));
      }
    });
  }, [routerLocation.pathname]);

  return (
    <div className='flex min-h-screen w-full'>
      <SidebarProvider defaultOpen={false}>
        <SidebarAutoExpander
          navigation={navigation}
          location={routerLocation}
        />
        <Sidebar
          collapsible='icon'
          variant='inset'
          className='p-4 bg-sidebar group-data-[collapsible=icon]:p-0 h-screen'
        >
          <SidebarHeader className='group-data-[collapsible=icon]:px-2 pb-8 pt-2 group-data-[collapsible=icon]:py-4 flex justify-center items-start'>
            <Logo />
          </SidebarHeader>
          <SidebarContent className='flex flex-col justify-between'>
            <SidebarGroup className='group-data-[collapsible=icon]:px-2'>
              <SidebarGroupContent>
                <SidebarMenu className='gap-2 group-data-[collapsible=icon]:gap-3'>
                  {navigation.map((item) => (
                    <SidebarMenuItem key={item.name} hidden={item.hidden}>
                      {item.subItems ? (
                        <>
                          <div
                            className={cn(
                              'relative flex items-center group-data-[collapsible=icon]:justify-center gap-2 w-full p-2 px-4 group-data-[collapsible=icon]:p-1 rounded-md transition-colors duration-75 cursor-pointer select-none group-data-[collapsible=icon]:hidden',
                              !openMenus[item.name] &&
                                isSubItemActive(item.subItems)
                                ? 'bg-gradient-to-l from-primary/10 via-primary/5 to-transparent text-primary'
                                : 'hover:text-sidebar-accent-foreground/80 text-muted-foreground'
                            )}
                            onClick={() =>
                              setOpenMenus((prev) => ({
                                ...prev,
                                [item.name]: !prev[item.name],
                              }))
                            }
                          >
                            <item.icon className='size-5' />
                            <span className='group-data-[collapsible=icon]:hidden text-sm'>
                              {item.name}
                            </span>
                            <ChevronDownIcon
                              className={cn(
                                'size-4 ml-auto transition-transform duration-200 group-data-[collapsible=icon]:hidden',
                                openMenus[item.name] ? 'rotate-180' : 'rotate-0'
                              )}
                            />
                          </div>

                          {openMenus[item.name] && (
                            <ul className='border-l-2 border-sidebar-border ml-4 mt-1 flex flex-col gap-1 group-data-[collapsible=icon]:hidden'>
                              {item.subItems.map((sub) => (
                                <li key={sub.name}>
                                  <NavLink
                                    to={sub.to}
                                    end
                                    className={({ isActive }) =>
                                      cn(
                                        'relative flex items-center gap-2 w-full p-2 px-4 rounded-md transition-colors duration-75',
                                        isActive
                                          ? 'bg-gradient-to-l from-primary/10 via-primary/5 to-transparent text-primary'
                                          : 'hover:text-sidebar-accent-foreground/80 text-muted-foreground'
                                      )
                                    }
                                  >
                                    {sub.name}
                                  </NavLink>
                                </li>
                              ))}
                            </ul>
                          )}

                          <Popover>
                            <PopoverTrigger asChild>
                              <div
                                className={cn(
                                  'hidden group-data-[collapsible=icon]:flex items-center justify-center w-full h-10 rounded-md transition-colors duration-75 cursor-pointer select-none',
                                  isSubItemActive(item.subItems)
                                    ? 'bg-gradient-to-l from-primary/10 via-primary/5 to-transparent text-primary'
                                    : 'hover:text-sidebar-accent-foreground/80 text-muted-foreground'
                                )}
                              >
                                <item.icon className='size-5' />
                              </div>
                            </PopoverTrigger>
                            <PopoverContent side='right' className='w-auto p-2'>
                              <div className='flex flex-col gap-1'>
                                <p className='font-medium text-sm mb-1'>
                                  {item.name}
                                </p>
                                {item.subItems.map((sub) => (
                                  <NavLink
                                    key={sub.name}
                                    to={sub.to}
                                    end
                                    className={({ isActive }) =>
                                      cn(
                                        'text-xs px-2 py-1 rounded hover:bg-accent transition-colors whitespace-nowrap',
                                        isActive &&
                                          'bg-primary text-primary-foreground'
                                      )
                                    }
                                  >
                                    {sub.name}
                                  </NavLink>
                                ))}
                              </div>
                            </PopoverContent>
                          </Popover>
                        </>
                      ) : (
                        <NavLink
                          to={item.to!}
                          end
                          className={({ isActive }) =>
                            cn(
                              'relative flex items-center group-data-[collapsible=icon]:justify-center gap-2 w-full p-2 px-4 group-data-[collapsible=icon]:h-10 group-data-[collapsible=icon]:p-0 rounded-md transition-colors duration-75',
                              isActive
                                ? 'bg-gradient-to-l from-primary/10 via-primary/5 to-transparent text-primary'
                                : 'hover:text-sidebar-accent-foreground/80 text-muted-foreground'
                            )
                          }
                        >
                          <item.icon className='size-5' />
                          <span className='group-data-[collapsible=icon]:hidden text-sm'>
                            {item.name}
                          </span>
                        </NavLink>
                      )}
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
            <SidebarFooter className='border-t border-sidebar-border py-4 px-2 space-y-2 group-data-[collapsible=icon]:px-2'>
              <div>
                <MotivationalQuoteCard />
              </div>
              <SidebarMenu className='gap-2 group-data-[collapsible=icon]:gap-1'>
                {bottomNavigation.map((item) => (
                  <SidebarMenuItem key={item.name}>
                    <NavLink
                      to={item.to}
                      end
                      className={({ isActive }) =>
                        cn(
                          'relative flex items-center group-data-[collapsible=icon]:justify-center gap-2 w-full p-2 px-4 group-data-[collapsible=icon]:h-10 group-data-[collapsible=icon]:p-0 rounded-md transition-colors duration-75',
                          isActive
                            ? 'bg-gradient-to-l from-primary/10 via-primary/5 to-transparent text-primary'
                            : 'hover:text-sidebar-accent-foreground/80 text-muted-foreground'
                        )
                      }
                    >
                      <item.icon className='size-5' />
                      <span className='group-data-[collapsible=icon]:hidden text-sm'>
                        {item.name}
                      </span>
                    </NavLink>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>

              <SidebarMenu className='group-data-[collapsible=icon]:gap-1'>
                <SidebarMenuItem className='flex flex-row items-center justify-between gap-2 group-data-[collapsible=icon]:justify-end'>
                  <Button
                    onClick={() =>
                      navigate(
                        paths.student.profile.getHref(studentIdParam as string)
                      )
                    }
                    variant='ghost'
                    className='w-full justify-between text-left px-0 group-data-[collapsible=icon]:hidden'
                  >
                    <div className='flex flex-row justify-start gap-2 w-full'>
                      <Avatar>
                        <AvatarImage src={user?.avatarUrl} />
                        <AvatarFallback>
                          {user?.fullName ? getInitials(user.fullName) : ''}
                        </AvatarFallback>
                      </Avatar>
                      <div className='flex flex-col'>
                        <span className='text-xs font-bold'>
                          {getFirstAndLastWord(user?.fullName ?? '')}
                        </span>
                        <span className='text-xs text-muted-foreground'>
                          {getRoleLabel(user?.role as Role)}
                        </span>
                      </div>
                    </div>
                  </Button>

                  <Button
                    variant='ghost'
                    size='icon'
                    onClick={() => logout.mutate({})}
                    title='Sair'
                    className='group-data-[collapsible=icon]:h-10 group-data-[collapsible=icon]:w-10'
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
