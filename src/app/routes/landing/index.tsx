import { useState, useEffect } from 'react';
import { useLocation } from 'react-router';
import { Header } from './header';
import { HeroSection } from './hero-section';
import { ProblemSection } from './problem-section';
import { EcosystemSection } from './ecosystem-section';
import { GenomeSection } from './genome-section';
import { WaitlistSection } from './waitlist-section';
import { Footer } from './footer';
import { AnimatedBackground } from './animated-background';

const MedXLanding = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Quando a página carregar com um hash (#section), faz scroll para a seção
    const hash = location.hash.replace('#', '');
    if (hash) {
      // Pequeno delay para garantir que os elementos foram renderizados
      setTimeout(() => {
        const element = document.getElementById(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  }, [location.hash]);

  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <div className='dark min-h-screen text-foreground font-sans selection:bg-primary selection:text-white overflow-x-hidden relative'>
      <AnimatedBackground />

      <Header
        isScrolled={isScrolled}
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
        handleScroll={handleScroll}
      />

      <HeroSection handleScroll={handleScroll} />

      <ProblemSection />

      <EcosystemSection />

      <GenomeSection />

      <WaitlistSection />

      <Footer handleScroll={handleScroll} />
    </div>
  );
};

export default MedXLanding;
