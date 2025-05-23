import { Link } from '@/components/ui/link';
import { paths } from '@/config/paths';
import { Button } from '@/components/ui/button';
import { IconError404 } from '@tabler/icons-react';

const NotFoundRoute = () => {
  return (
    <div className='mt-52 flex flex-col items-center font-semibold'>
      <IconError404 size={96} />
      <h1 className='text-xl'>Página não encontrada</h1>
      <p className='text-muted-foreground'>
        Desculpe, a página que você está procurando não existe.
      </p>

      <Link to={paths.home.getHref()} replace className='mt-4'>
        <Button>Voltar para a página inicial</Button>
      </Link>
    </div>
  );
};

export default NotFoundRoute;
