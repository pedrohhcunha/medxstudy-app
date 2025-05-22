import { Button } from '@/components/ui/button';
import {
  IconBrandReact,
  IconBrandVite,
  IconBrandTailwind,
  IconBrandTypescript,
} from '@tabler/icons-react';
import { ThemeModeToggle } from './components/theme/theme-mode-toggle';

function App() {
  return (
    <div className='flex flex-col items-center justify-center min-h-svh gap-4'>
      <ThemeModeToggle />
      <Button>Click me</Button>
      <div className='flex gap-2'>
        <IconBrandReact className='h-14 w-14' stroke={1} />
        <IconBrandVite className='h-14 w-14' stroke={1} />
        <IconBrandTailwind className='h-14 w-14' stroke={1} />
        <IconBrandTypescript className='h-14 w-14' stroke={1} />
      </div>
    </div>
  );
}

export default App;
