import { ComputerIcon, Sun03Icon, Moon02Icon } from 'hugeicons-react';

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
          {theme === 'light' && <Sun03Icon className='size-4' />}
          {theme === 'dark' && <Moon02Icon className='size-4' />}
          {theme === 'system' && <ComputerIcon className='size-4' />}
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
            <Sun03Icon className='size-4' />
            <span>Claro</span>
          </div>
        </SelectItem>
        <SelectItem value='dark'>
          <div className='flex items-center gap-2'>
            <Moon02Icon className='size-4' />
            <span>Escuro</span>
          </div>
        </SelectItem>
        <SelectItem value='system'>
          <div className='flex items-center gap-2'>
            <ComputerIcon className='size-4' />
            <span>Sistema</span>
          </div>
        </SelectItem>
      </SelectContent>
    </Select>
  );
}
