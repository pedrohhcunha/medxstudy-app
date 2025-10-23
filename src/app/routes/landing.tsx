import logo from '@/assets/images/medx.png';
import { Link } from '@/components/ui/link';
import { paths } from '@/config/paths';

const LandingPageRoute = () => {
  return (
    <div className='min-h-screen flex flex-col items-center justify-center text-foreground p-8'>
      <img src={logo} alt='MedX' className='w-16 h-auto mb-2 rounded-lg' />
      <h1 className='text-4xl font-bold mb-4'>MedX Study</h1>

      <Link
        to={paths.auth.login.getHref()}
        className='bg-primary hover:bg-primary/90 px-8 py-3 rounded-lg text-lg font-medium transition-colors text-white hover:text-white'
      >
        Acessar
      </Link>
    </div>
  );
};

export default LandingPageRoute;
