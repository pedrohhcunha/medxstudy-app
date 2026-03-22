import { Menu01Icon as Menu, Cancel01Icon as X } from 'hugeicons-react';
import { useNavigate, useLocation, Link } from 'react-router';
import medxLogo from '@/assets/images/medx-vertical-branca.png';
import { paths } from '@/config/paths';

interface HeaderProps {
  isScrolled: boolean;
  isMenuOpen: boolean;
  setIsMenuOpen: (value: boolean) => void;
  handleScroll: (id: string) => void;
}

export const Header = ({
  isScrolled,
  isMenuOpen,
  setIsMenuOpen,
  handleScroll,
}: HeaderProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const isLandingPage = location.pathname === '/';

  const handleNavigation = (sectionId: string) => {
    if (isLandingPage) {
      handleScroll(sectionId);
    } else {
      navigate(`/#${sectionId}`);
    }
  };

  return (
    <>
      {/* NAVBAR */}
      <nav
        role='navigation'
        aria-label='Navegação principal'
        className='fixed top-0 left-0 right-0 z-50 transition-all duration-300'
      >
        {/* Top bar */}
        <div className='bg-linear-to-r from-primary to-primary-lighter text-xs md:text-sm py-2 text-center font-medium tracking-wide text-white px-4'>
          ✨ Neurociência + IA aplicadas ao estudo da Medicina
        </div>

        {/* Navbar Content */}
        <div
          className={`transition-all duration-300 ${
            isScrolled
              ? 'bg-background/70 backdrop-blur-xl border-b border-secondary/50 shadow-lg shadow-primary/5'
              : 'bg-background/90 backdrop-blur-md border-b border-secondary/30'
          }`}
        >
          <div className='max-w-7xl mx-auto px-6 h-16 flex items-center justify-between'>
            {/* Logo */}
            <a
              href='/'
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              aria-label='MedX Study — Ir para o início'
              className='flex items-center'
            >
              <img
                src={medxLogo}
                alt='MedX Study'
                className='h-6 w-auto'
                width={120}
                height={24}
              />
            </a>

            {/* Desktop Links */}
            <div className='hidden md:flex items-center gap-6 text-muted-foreground font-medium'>
              <button
                onClick={() => handleNavigation('problems')}
                className='text-sm hover:text-white transition'
              >
                O Problema
              </button>
              <button
                onClick={() => handleNavigation('ecosystem')}
                className='text-sm hover:text-white transition'
              >
                O Ecossistema
              </button>
              <button
                onClick={() => handleNavigation('genome')}
                className='text-sm hover:text-white transition'
              >
                Genome AI
              </button>

              <div className='flex items-center gap-2 ml-2'>
                <Link
                  to={paths.auth.login.getHref()}
                  className='px-4 py-2 text-sm text-muted-foreground hover:text-white border border-secondary/50 hover:border-primary/50 rounded-lg transition-all font-semibold'
                >
                  Entrar
                </Link>
                <Link
                  to={paths.auth.register.getHref()}
                  className='px-5 py-2 text-sm bg-primary hover:bg-primary/90 text-white rounded-lg transition-all shadow-[0_0_15px_rgba(27,100,211,0.4)] font-semibold'
                >
                  Criar conta
                </Link>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              className='md:hidden text-white'
              aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={isMenuOpen}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X aria-hidden='true' />
              ) : (
                <Menu aria-hidden='true' />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div
            role='menu'
            className='md:hidden bg-background/95 backdrop-blur-xl border-b border-secondary/30 p-6 flex flex-col gap-4'
          >
            <button
              onClick={() => handleNavigation('problems')}
              className='text-left text-sm text-muted-foreground hover:text-white transition'
              role='menuitem'
            >
              O Problema
            </button>
            <button
              onClick={() => handleNavigation('ecosystem')}
              className='text-left text-sm text-muted-foreground hover:text-white transition'
              role='menuitem'
            >
              O Ecossistema
            </button>
            <button
              onClick={() => handleNavigation('genome')}
              className='text-left text-sm text-muted-foreground hover:text-white transition'
              role='menuitem'
            >
              Genome AI
            </button>
            <div className='flex flex-col gap-2 pt-2 border-t border-secondary/20'>
              <Link
                to={paths.auth.login.getHref()}
                className='w-full py-3 text-center text-sm text-muted-foreground hover:text-white border border-secondary/50 hover:border-primary/50 rounded-lg transition-all font-semibold'
                onClick={() => setIsMenuOpen(false)}
              >
                Entrar
              </Link>
              <Link
                to={paths.auth.register.getHref()}
                className='w-full py-3 text-center text-sm bg-primary hover:bg-primary/90 text-white rounded-lg transition-all font-bold'
                onClick={() => setIsMenuOpen(false)}
              >
                Criar conta
              </Link>
            </div>
          </div>
        )}
      </nav>
    </>
  );
};
