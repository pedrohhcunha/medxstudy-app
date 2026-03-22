import { useState, useEffect } from 'react';
import { useLocation } from 'react-router';
import { Head } from '@/components/seo';
import { Header } from './header';
import { HeroSection } from './hero-section';
import { ProblemSection } from './problem-section';
import { EcosystemSection } from './ecosystem-section';
import { GenomeSection } from './genome-section';
import { CTASection } from './cta-section';
import { Footer } from './footer';
import { AnimatedBackground } from './animated-background';

const META_DESCRIPTION =
  'Organize seus resumos, treine o raciocínio clínico e estude com IA personalizada. O Ecossistema Cognitivo que transforma a forma como estudantes de medicina aprendem.';

const MedXLanding = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const hash = location.hash.replace('#', '');
    if (hash) {
      setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  }, [location.hash]);

  const handleScroll = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <>
      <Head
        title='Ecossistema Cognitivo para Medicina'
        description={META_DESCRIPTION}
      >
        {/* Open Graph */}
        <meta property='og:type' content='website' />
        <meta
          property='og:title'
          content='MedX Study — Ecossistema Cognitivo para Medicina'
        />
        <meta property='og:description' content={META_DESCRIPTION} />
        <meta property='og:image' content='/medx.png' />
        <meta property='og:site_name' content='MedX Study' />
        <meta property='og:locale' content='pt_BR' />
        {/* Twitter */}
        <meta name='twitter:card' content='summary_large_image' />
        <meta
          name='twitter:title'
          content='MedX Study — Ecossistema Cognitivo para Medicina'
        />
        <meta name='twitter:description' content={META_DESCRIPTION} />
        <meta name='twitter:image' content='/medx.png' />
        {/* SEO */}
        <meta
          name='keywords'
          content='medicina, estudo médico, residência médica, raciocínio clínico, IA medicina, resumos medicina, plataforma estudos'
        />
        <meta name='robots' content='index, follow' />
        <link rel='canonical' href='https://medxstudy.com.br/' />
      </Head>

      <div
        className='dark min-h-screen text-foreground font-sans selection:bg-primary selection:text-white overflow-x-hidden relative'
        lang='pt-BR'
      >
        <AnimatedBackground />

        <Header
          isScrolled={isScrolled}
          isMenuOpen={isMenuOpen}
          setIsMenuOpen={setIsMenuOpen}
          handleScroll={handleScroll}
        />

        <main id='main-content'>
          <HeroSection handleScroll={handleScroll} />
          <ProblemSection />
          <EcosystemSection />
          <GenomeSection />
          <CTASection />
        </main>

        <Footer handleScroll={handleScroll} />
      </div>
    </>
  );
};

export default MedXLanding;
