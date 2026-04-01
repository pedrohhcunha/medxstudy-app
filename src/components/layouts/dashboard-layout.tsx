import { useEffect, useState } from 'react';
import { NavLink, useLocation, useNavigate, useNavigation } from 'react-router';

import icon from '@/assets/images/medx.png';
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
import { useLogout, useUser } from '@/lib/auth';
import { tokenStorage } from '@/lib/token';
import { cn } from '@/lib/utils';
import { useQueryClient } from '@tanstack/react-query';

import {
  File01Icon,
  LayoutGridIcon,
  QuestionIcon,
  StudentIcon,
  UserGroupIcon,
  UserMultiple02Icon,
} from 'hugeicons-react';
import { Link } from '../ui/link';
import { NavUser } from './nav-user';

type SideNavigationItem = {
  name: string;
  to: string;
  icon: React.ComponentType<{ className?: string }>;
  hidden?: boolean;
};

const NAV_ITEM_BASE =
  'relative flex items-center group-data-[collapsible=icon]:justify-center gap-2 w-full p-1 py-1.5 group-data-[collapsible=icon]:p-1 rounded-[10px] transition-colors duration-75 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sidebar-ring';

const NAV_ITEM_ACTIVE =
  'bg-gradient-to-l from-primary/10 via-primary/5 to-primary/5 text-primary';

const NAV_ITEM_INACTIVE =
  'hover:text-primary dark:hover:text-sidebar-accent-foreground/80 text-muted-foreground';

const Logo = () => {
  return (
    <Link
      className='flex items-center justify-center w-full'
      to={paths.app.dashboard.getHref()}
    >
      <img className='h-8 w-auto object-contain ' src={icon} alt='MedXStudy' />
    </Link>
  );
};

const Progress = () => {
  const { state, location } = useNavigation();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setProgress(0);
  }, [location?.pathname]);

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

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();
  const routerLocation = useLocation();
  const queryClient = useQueryClient();
  const { data: user } = useUser();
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

  const navigation = [
    {
      name: 'Dashboard',
      to: paths.app.dashboard.getHref(),
      icon: LayoutGridIcon,
    },
    {
      name: 'Usuários',
      to: paths.app.users.getHref(),
      icon: UserGroupIcon,
    },
    {
      name: 'Estudantes',
      to: paths.app.students.getHref(),
      icon: StudentIcon,
    },
    {
      name: 'Documentos',
      to: paths.app.documents.getHref(),
      icon: File01Icon,
    },
    {
      name: 'Lista de Espera',
      to: paths.app.waitlist.getHref(),
      icon: UserMultiple02Icon,
    },
    {
      name: 'FAQ',
      to: paths.app.faqs.getHref(),
      icon: QuestionIcon,
    },
  ].filter(Boolean) as SideNavigationItem[];

  const isNavigationItemActive = (item: SideNavigationItem) => {
    if (item.to === paths.app.dashboard.getHref()) {
      return routerLocation.pathname === item.to;
    }

    return (
      routerLocation.pathname === item.to ||
      routerLocation.pathname.startsWith(item.to + '/')
    );
  };

  return (
    <div className='relative flex h-screen w-full overflow-hidden'>
      <SidebarProvider defaultOpen={true}>
        <Sidebar
          collapsible='icon'
          variant='inset'
          className='bg-sidebar p-0 h-screen border-r border-border/40'
        >
          <SidebarHeader className='px-2 pt-6 pb-4 group-data-[collapsible=icon]:pt-4 flex justify-center items-start'>
            <Logo />
          </SidebarHeader>
          <SidebarContent className='flex flex-col justify-between'>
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

            <SidebarFooter className='py-4 px-2'>
              <NavUser
                user={{
                  fullName: user?.fullName ?? '',
                  email: user?.email ?? '',
                  avatar: user?.avatarUrl,
                }}
                onOpenSettings={() => navigate(paths.app.settings.getHref())}
                onLogout={() => logout.mutate({})}
                hideSupport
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
