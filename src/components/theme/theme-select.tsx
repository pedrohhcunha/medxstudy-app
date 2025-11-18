import {
  IconDeviceDesktop,
  IconFlare,
  IconMoonStars,
} from '@tabler/icons-react';

import { useTheme } from '@/components/theme/theme-provider';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export function ThemeSelect() {
  const { theme, setTheme } = useTheme();

  return (
    <Select
      value={theme}
      onValueChange={(value) => setTheme(value as 'light' | 'dark' | 'system')}
    >
      <SelectTrigger className='w-[180px]'>
        <div className='flex items-center gap-2'>
          {theme === 'light' && <IconFlare className='size-4' />}
          {theme === 'dark' && <IconMoonStars className='size-4' />}
          {theme === 'system' && <IconDeviceDesktop className='size-4' />}
          <SelectValue>
            {theme === 'light' && 'Claro'}
            {theme === 'dark' && 'Escuro'}
            {theme === 'system' && 'Sistema'}
          </SelectValue>
        </div>
      </SelectTrigger>
      <SelectContent>
        <SelectItem value='light'>
          <div className='flex items-center gap-2'>
            <IconFlare className='size-4' />
            <span>Claro</span>
          </div>
        </SelectItem>
        <SelectItem value='dark'>
          <div className='flex items-center gap-2'>
            <IconMoonStars className='size-4' />
            <span>Escuro</span>
          </div>
        </SelectItem>
        <SelectItem value='system'>
          <div className='flex items-center gap-2'>
            <IconDeviceDesktop className='size-4' />
            <span>Sistema</span>
          </div>
        </SelectItem>
      </SelectContent>
    </Select>
  );
}
