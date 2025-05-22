import { Link } from '@/components/ui/link';
import { paths } from '@/config/paths';

const NotFoundRoute = () => {
  return (
    <div className='mt-52 flex flex-col items-center font-semibold'>
      <h1>404 - Não encontrado</h1>
      <p>Desculpe, a página que você está procurando não existe.</p>
      <Link to={paths.home.getHref()} replace>
        Voltar para a página inicial
      </Link>
    </div>
  );
};

export default NotFoundRoute;
