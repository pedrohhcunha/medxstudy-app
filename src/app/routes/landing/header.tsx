import { Menu01Icon as Menu, Cancel01Icon as X } from 'hugeicons-react';
import { useNavigate, useLocation } from 'react-router';
import medxLogo from '@/assets/images/medx-vertical-branca.png';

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
      {/* 2. NAVBAR */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300`}
      >
        {/* 1. TOP BAR (Aviso) */}
        <div className='bg-linear-to-r from-primary to-secondary text-xs md:text-sm py-2.5 md:py-2 text-center font-medium tracking-wide text-white px-4'>
          <span className='inline-block'>
            🚀 Vagas limitadas para acesso antecipado.
          </span>{' '}
          <span
            className='hidden sm:inline underline cursor-pointer hover:text-white/80 transition'
            onClick={() => handleNavigation('waitlist')}
          >
            Garantir minha vaga.
          </span>
        </div>

        {/* Navbar Content */}
        <div
          className={`transition-all duration-300 ${
            isScrolled
              ? 'bg-background/70 backdrop-blur-xl border-b border-secondary/50 shadow-lg shadow-primary/5'
              : 'bg-background/90 backdrop-blur-md border-b border-secondary/30'
          }`}
        >
          <div className='max-w-7xl mx-auto px-6 h-20 flex items-center justify-between'>
            {/* Logo Concept */}
            <div
              className='flex items-center cursor-pointer'
              onClick={() => window.scrollTo(0, 0)}
            >
              <img
                src={medxLogo}
                alt='MedX Study Logo'
                className='h-6 w-auto'
              />
            </div>

            {/* Desktop Links */}
            <div className='hidden md:flex items-center gap-8 text-muted-foreground font-medium'>
              <button
                onClick={() => handleNavigation('problems')}
                className='hover:text-white transition'
              >
                O Problema
              </button>
              <button
                onClick={() => handleNavigation('ecosystem')}
                className='hover:text-white transition'
              >
                O Ecossistema
              </button>
              <button
                onClick={() => handleNavigation('genome')}
                className='hover:text-white transition'
              >
                Genome AI
              </button>
              <button
                onClick={() => handleNavigation('waitlist')}
                className='px-6 py-2.5 bg-primary hover:bg-primary/90 text-white rounded-full transition-all shadow-[0_0_15px_rgba(27,100,211,0.5)] font-semibold'
              >
                Lista de Espera
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className='md:hidden text-white'
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className='md:hidden bg-background border-b border-secondary/30 p-6 flex flex-col gap-4'>
            <button
              onClick={() => handleNavigation('problems')}
              className='text-left text-muted-foreground'
            >
              O Problema
            </button>
            <button
              onClick={() => handleNavigation('ecosystem')}
              className='text-left text-muted-foreground'
            >
              O Ecossistema
            </button>
            <button
              onClick={() => handleNavigation('genome')}
              className='text-left text-muted-foreground'
            >
              Genome AI
            </button>
            <button
              onClick={() => handleNavigation('waitlist')}
              className='text-center w-full py-3 bg-primary rounded-lg font-bold'
            >
              Lista de Espera
            </button>
          </div>
        )}
      </nav>
    </>
  );
};
