import { useState, useEffect } from 'react';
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

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
