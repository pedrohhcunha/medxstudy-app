import {
  IconUsers,
  IconLayoutGrid,
  IconUser,
  // IconLayoutSidebar,
  IconMenu2,
} from '@tabler/icons-react';
import { useEffect, useState } from 'react';
import { NavLink, useNavigate, useNavigation } from 'react-router';

import logo from '@/assets/images/epicora.png';
import { ThemeModeToggle } from '@/components/theme/theme-mode-toggle';
import { Button } from '@/components/ui/button';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarTrigger,
  SidebarMenu,
  SidebarMenuItem,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarProvider,
} from '@/components/ui/sidebar';
import { paths } from '@/config/paths';
import { useLogout } from '@/lib/auth';
import { cn } from '@/lib/utils';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';
import { Link } from '../ui/link';

type SideNavigationItem = {
  name: string;
  to: string;
  icon: (props: React.SVGProps<SVGSVGElement>) => React.ReactNode;
};

const Logo = () => {
  return (
    <Link className='flex items-center' to={paths.home.getHref()}>
      <img className='h-8 w-auto' src={logo} alt='Epicora' />
      <span className='text-lg font-semibold text-sidebar-foreground ml-2 group-data-[collapsible=icon]:hidden'>
        Epicora
      </span>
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
  const logout = useLogout({
    onSuccess: () => navigate(paths.auth.login.getHref(location.pathname)),
  });

  const navigation = [
    {
      name: 'Dashboard',
      to: paths.app.dashboard.getHref(),
      icon: IconLayoutGrid,
    },
    {
      name: 'Usuários',
      to: paths.app.users.getHref(),
      icon: IconUsers,
    },
  ].filter(Boolean) as SideNavigationItem[];

  return (
    <div className='flex min-h-screen w-full bg-muted/40'>
      <SidebarProvider>
        <Sidebar collapsible='icon'>
          <SidebarHeader className='border-b border-sidebar-border p-4 group-data-[collapsible=icon]:px-2 py-4 flex justify-center items-center'>
            <Logo />
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Menu</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {navigation.map((item) => (
                    <SidebarMenuItem key={item.name}>
                      <NavLink
                        to={item.to}
                        end
                        className={({ isActive }) =>
                          cn(
                            'flex items-center group-data-[collapsible=icon]:justify-center gap-2 w-full p-2 rounded-md hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors duration-75',
                            isActive &&
                              'bg-sidebar-primary text-sidebar-primary-foreground',
                          )
                        }
                      >
                        <item.icon className='size-5' />
                        <span className='group-data-[collapsible=icon]:hidden'>
                          {item.name}
                        </span>
                      </NavLink>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>

        <div className='flex-1 flex flex-col min-h-screen'>
          <header className='sticky top-0 z-30 flex h-14 items-center justify-between w-full gap-4 border-b bg-background p-4 group-data-[collapsible=icon]:p-2 sm:static sm:h-auto sm:border-0 sm:bg-transparent'>
            <Progress />
            <SidebarTrigger
              variant='outline'
              className='p-4 overflow-hidden transition-colors duration-75'
              size='icon'
            >
              <IconMenu2 className='size-5' />
              <span className='sr-only'>Abrir menu</span>
            </SidebarTrigger>
            <div className='flex items-center gap-2'>
              <ThemeModeToggle />
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant='outline'
                    size='icon'
                    className='overflow-hidden transition-colors duration-75'
                  >
                    <span className='sr-only'>Abrir menu de usuário</span>
                    <IconUser className='rounded-full' />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align='end'>
                  <DropdownMenuItem
                    onClick={() => navigate(paths.app.profile.getHref())}
                    className={cn(
                      'block px-4 py-2 text-sm transition-colors duration-75',
                    )}
                  >
                    Perfil
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    className={cn(
                      'block px-4 py-2 text-sm w-full transition-colors duration-75',
                    )}
                    onClick={() => logout.mutate({})}
                  >
                    Sair
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </header>
          <main className='flex-1 p-4 sm:px-6 sm:py-4'>{children}</main>
        </div>
      </SidebarProvider>
    </div>
  );
}
