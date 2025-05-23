import { useEffect, useState } from 'react';
import { NavLink, useNavigate, useNavigation } from 'react-router';
import {
  IconUsers,
  IconLayoutGrid,
  IconUser,
  IconLayoutSidebar,
} from '@tabler/icons-react';

import logo from '@/assets/images/epicora.png';
import { Button } from '@/components/ui/button';
import { Drawer, DrawerContent, DrawerTrigger } from '@/components/ui/drawer';
import { paths } from '@/config/paths';
import { useLogout } from '@/lib/auth';
// import { ROLES, useAuthorization } from '@/lib/authorization';
import { cn } from '@/lib/utils';
import { ThemeModeToggle } from '@/components/theme/theme-mode-toggle';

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
      <span className='text-lg font-semibold text-sidebar-foreground ml-2'>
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
  // const { checkAccess } = useAuthorization();
  const navigation = [
    {
      name: 'Dashboard',
      to: paths.app.dashboard.getHref(),
      icon: IconLayoutGrid,
    },
    // { name: 'Discussions', to: paths.app.discussions.getHref(), icon: Folder },
    // checkAccess({ allowedRoles: [ROLES.ADMIN] }) && {
    //   name: 'Users',
    //   to: paths.app.users.getHref(),
    //   icon: Users,
    // },
    {
      name: 'Usuários',
      to: paths.app.users.getHref(),
      icon: IconUsers,
    },
  ].filter(Boolean) as SideNavigationItem[];

  return (
    <div className='flex min-h-screen w-full flex-col bg-muted/40'>
      <aside className='fixed inset-y-0 left-0 z-10 hidden w-60 flex-col border-r border-sidebar-border bg-sidebar sm:flex'>
        <nav className='flex flex-col items-center gap-1 px-2 py-4'>
          <div className='flex h-16 shrink-0 items-center px-4'>
            <Logo />
          </div>
          {navigation.map((item) => (
            <NavLink
              key={item.name}
              to={item.to}
              end
              className={({ isActive }) =>
                cn(
                  'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors duration-75',
                  'group flex flex-1 w-full items-center rounded-md p-2 text-sm font-medium',
                  isActive &&
                    'bg-sidebar-primary text-sidebar-primary-foreground'
                )
              }
            >
              <item.icon
                className={cn('mr-2 size-5 shrink-0')}
                aria-hidden='true'
              />
              {item.name}
            </NavLink>
          ))}
        </nav>
      </aside>
      <div className='flex flex-col sm:gap-4 sm:py-4 sm:pl-60'>
        <header className='sticky top-0 z-30 flex h-14 items-center justify-between gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:justify-end sm:border-0 sm:bg-transparent sm:px-6'>
          <Progress />
          <Drawer direction='left'>
            <DrawerTrigger asChild>
              <Button
                size='icon'
                variant='outline'
                className='sm:hidden transition-colors duration-75'
              >
                <IconLayoutSidebar className='size-5' />
                <span className='sr-only'>Toggle Menu</span>
              </Button>
            </DrawerTrigger>
            <DrawerContent className='bg-sidebar border-sidebar-border pt-10 text-sidebar-foreground sm:max-w-60'>
              <nav className='grid gap-2 text-lg font-medium'>
                <div className='flex h-16 shrink-0 items-center px-4'>
                  <Logo />
                </div>
                {navigation.map((item) => (
                  <NavLink
                    key={item.name}
                    to={item.to}
                    end
                    className={({ isActive }) =>
                      cn(
                        'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors duration-100',
                        'group flex flex-1 w-full items-center rounded-md p-2 text-sm font-medium',
                        isActive &&
                          'bg-sidebar-primary text-sidebar-primary-foreground'
                      )
                    }
                  >
                    <item.icon
                      className={cn('mr-2 size-5 shrink-0')}
                      aria-hidden='true'
                    />
                    {item.name}
                  </NavLink>
                ))}
              </nav>
            </DrawerContent>
          </Drawer>
          <div className='flex items-center gap-2'>
            <ThemeModeToggle />
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant='outline'
                  size='icon'
                  className='overflow-hidden transition-colors duration-75'
                >
                  <span className='sr-only'>Open user menu</span>
                  <IconUser className='rounded-full' />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align='end'>
                <DropdownMenuItem
                  onClick={() => navigate(paths.app.profile.getHref())}
                  className={cn(
                    'block px-4 py-2 text-sm transition-colors duration-75'
                  )}
                >
                  Perfil
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  className={cn(
                    'block px-4 py-2 text-sm w-full transition-colors duration-75'
                  )}
                  onClick={() => logout.mutate({})}
                >
                  Sair
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>
        <main className='grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8'>
          {children}
        </main>
      </div>
    </div>
  );
}
