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
import { useLogout } from '@/lib/auth';
import { cn } from '@/lib/utils';

import {
  File01Icon,
  LayoutGridIcon,
  Logout01Icon,
  QuestionIcon,
  Settings02Icon,
  StudentIcon,
  UserGroupIcon,
  UserMultiple02Icon,
} from 'hugeicons-react';
import { Link } from '../ui/link';

type SideNavigationItem = {
  name: string;
  to: string;
  icon: (props: React.SVGProps<SVGSVGElement>) => React.ReactNode;
  hidden?: boolean;
};

const Logo = () => {
  return (
    <Link
      className='flex items-center justify-center w-full'
      to={paths.app.dashboard.getHref()}
    >
      <img className='h-8 w-auto object-contain ' src={icon} alt='MedX' />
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
  const location = useLocation();
  const logout = useLogout({
    onSuccess: () => navigate(paths.auth.login.getHref(location.pathname)),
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

  return (
    <div className='relative flex h-screen w-full overflow-hidden'>
      <SidebarProvider defaultOpen={false}>
        <Sidebar
          collapsible='icon'
          variant='inset'
          className='bg-sidebar p-0 h-screen border-r border-border/40'
        >
          <SidebarHeader className='px-2 pb-8 pt-2 py-4 flex justify-center items-start max-w-[60px]'>
            <Logo />
          </SidebarHeader>
          <SidebarContent className='flex flex-col justify-between max-w-[60px]'>
            <SidebarGroup className='px-2'>
              <SidebarGroupContent>
                <SidebarMenu className='gap-3'>
                  {navigation.map((item) => (
                    <SidebarMenuItem
                      description={item.name}
                      key={item.name}
                      className='max-w-[60px]'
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

            <SidebarFooter className='py-4 px-2 space-y-2'>
              <SidebarMenu className='gap-1'>
                <SidebarMenuItem
                  description='Configurações'
                  className='max-w-[60px]'
                >
                  <NavLink
                    to={paths.app.settings.getHref()}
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
                    <Settings02Icon className='size-5' />
                  </NavLink>
                </SidebarMenuItem>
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
          <main className='flex-1 min-h-0 overflow-hidden'>{children}</main>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}
