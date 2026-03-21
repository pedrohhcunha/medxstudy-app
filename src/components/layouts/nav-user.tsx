import {
  More01Icon,
  Logout01Icon,
  Settings02Icon,
  HelpSquareIcon,
} from 'hugeicons-react';

import { getFirstAndLastWord, getInitials } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@/components/ui/sidebar';

type NavUserProps = {
  user: {
    fullName: string;
    email: string;
    avatar?: string;
  };
  onOpenSettings: () => void;
  onOpenSupport?: () => void;
  onLogout: () => void;
  hideSupport?: boolean;
};

export function NavUser({
  user,
  onOpenSettings,
  onOpenSupport,
  onLogout,
  hideSupport = false,
}: NavUserProps) {
  const { isMobile } = useSidebar();

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild className='cursor-pointer'>
            <SidebarMenuButton
              size='lg'
              className='data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground focus-visible:ring-inset'
            >
              <Avatar className='h-8 w-8 rounded-lg'>
                <AvatarImage src={user.avatar} alt={user.fullName} />
                <AvatarFallback className='rounded-lg'>
                  {getInitials(user.fullName)}
                </AvatarFallback>
              </Avatar>
              <div className='grid flex-1 text-left text-sm leading-tight group-data-[collapsible=icon]:hidden'>
                <span className='truncate font-medium'>
                  {getFirstAndLastWord(user.fullName)}
                </span>
                <span className='text-muted-foreground truncate text-xs'>
                  {user.email}
                </span>
              </div>
              <More01Icon
                strokeWidth={2}
                className='ml-auto size-4 group-data-[collapsible=icon]:hidden'
              />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className='min-w-56 rounded-lg w-[--radix-dropdown-menu-trigger-width]'
            side={isMobile ? 'bottom' : 'right'}
            align='end'
            sideOffset={4}
          >
            <DropdownMenuLabel className='p-0 font-normal'>
              <div className='flex items-center gap-2 px-1 py-1.5 text-left text-sm'>
                <Avatar className='h-8 w-8 rounded-lg'>
                  <AvatarImage src={user.avatar} alt={user.fullName} />
                  <AvatarFallback className='rounded-lg'>
                    {getInitials(user.fullName)}
                  </AvatarFallback>
                </Avatar>
                <div className='grid flex-1 text-left text-sm leading-tight'>
                  <span className='truncate font-medium'>
                    {getFirstAndLastWord(user.fullName)}
                  </span>
                  <span className='text-muted-foreground truncate text-xs'>
                    {user.email}
                  </span>
                </div>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              {!hideSupport && onOpenSupport && (
                <DropdownMenuItem
                  onClick={onOpenSupport}
                  className='cursor-pointer'
                >
                  <HelpSquareIcon strokeWidth={2} />
                  Suporte
                </DropdownMenuItem>
              )}
              <DropdownMenuItem
                onClick={onOpenSettings}
                className='cursor-pointer'
              >
                <Settings02Icon strokeWidth={2} />
                Configurações
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={onLogout} className='cursor-pointer'>
              <Logout01Icon strokeWidth={2} />
              Sair
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
