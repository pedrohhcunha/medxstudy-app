import { Button } from '@/components/ui/button';
import {
  IconBrandReact,
  IconBrandVite,
  IconBrandTailwind,
  IconBrandTypescript,
} from '@tabler/icons-react';
import { ThemeModeToggle } from './components/theme/theme-mode-toggle';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

type Post = {
  id: number;
  title: string;
  body: string;
};

function App() {
  const { data } = useQuery<Post[]>({
    queryKey: ['posts'],
    queryFn: async () => {
      return axios
        .get('https://jsonplaceholder.typicode.com/posts?_limit=10')
        .then((res) => res.data);
    },
  });

  return (
    <div className='flex flex-col items-center justify-center min-h-svh gap-4 p-6'>
      <ThemeModeToggle />
      <Button>Click me</Button>
      <div className='flex gap-2'>
        <IconBrandReact className='h-14 w-14' stroke={1} />
        <IconBrandVite className='h-14 w-14' stroke={1} />
        <IconBrandTailwind className='h-14 w-14' stroke={1} />
        <IconBrandTypescript className='h-14 w-14' stroke={1} />
      </div>
      <div className='max-w-2xl text-center'>
        {data?.map((post) => post.title)}
      </div>
    </div>
  );
}

export default App;
