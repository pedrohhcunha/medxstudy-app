import { Link } from 'react-router';
import {
  ArtificialIntelligence01Icon as Brain,
  Layers01Icon as Layers,
  TickDouble01Icon as CheckCircle2,
  ArrowRight01Icon as ArrowRight,
} from 'hugeicons-react';

interface HeroSectionProps {
  handleScroll: (id: string) => void;
}

export const HeroSection = ({ handleScroll }: HeroSectionProps) => {
  return (
    <section className='relative px-6 overflow-hidden pt-44 pb-24 flex items-center'>
      {/* Enhanced Background Elements */}
      <div className='absolute top-0 left-1/2 -translate-x-1/2 w-300 h-300 bg-primary/20 rounded-full blur-[180px] animate-pulse-slow' />
      <div className='absolute top-1/4 right-0 w-175 h-175 bg-secondary/15 rounded-full blur-[120px] animate-float-medium' />
      <div className='absolute bottom-0 left-0 w-150 h-150 bg-primary-lighter/15 rounded-full blur-[100px] animate-float-fast' />

      <div className='max-w-7xl mx-auto text-center relative z-10 w-full'>
        {/* Animated Badge */}
        <div className='inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-linear-to-r from-primary/20 to-secondary/20 border border-primary/40 text-primary text-sm font-bold mb-10 backdrop-blur-sm hover:scale-105 transition-transform cursor-default'>
          <span className='relative flex h-3 w-3'>
            <span className='animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75'></span>
            <span className='relative inline-flex rounded-full h-3 w-3 bg-primary shadow-lg shadow-primary/50'></span>
          </span>
          <div className='relative group cursor-default'>
            {/* Glow effect behind icon */}
            <div className='absolute inset-0 bg-linear-to-r from-primary via-primary-lighter to-primary blur-3xl opacity-40 group-hover:opacity-60 transition-opacity duration-500' />
          </div>
          Neurociência + IA aplicadas à Medicina
        </div>

        {/* Main Title */}
        <h1 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.15] mb-6 tracking-tight px-4'>
          Você não precisa de mais conteúdo.
          <br />
          <span className='block text-transparent bg-clip-text bg-linear-to-r from-primary via-primary-lighter to-primary bg-size-[200%_auto] animate-gradient-x text-shadow-glow'>
            Precisa aprender a pensar.
          </span>
        </h1>

        {/* Subtitle with Better Spacing */}
        <p className='text-lg sm:text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto mb-12 leading-relaxed px-4'>
          O primeiro{' '}
          <strong className='text-white font-bold'>
            Ecossistema Cognitivo
          </strong>{' '}
          que une organização inteligente, validação de competência e treino de
          raciocínio clínico.
        </p>

        {/* Enhanced Stats Row */}
        <div className='flex flex-wrap items-center justify-center gap-6 md:gap-10 mb-14 px-4'>
          <div className='group flex items-center gap-3 px-4 py-2 rounded-xl bg-card/30 backdrop-blur-sm border border-primary/20 hover:border-primary/50 hover:bg-card/50 transition-all'>
            <div className='p-2 bg-primary/20 rounded-lg group-hover:bg-primary/30 transition-colors'>
              <Layers className='w-5 h-5 text-primary' />
            </div>
            <span className='text-sm font-bold text-foreground whitespace-nowrap'>
              5 Módulos Integrados
            </span>
          </div>
          <div className='group flex items-center gap-3 px-4 py-2 rounded-xl bg-card/30 backdrop-blur-sm border border-primary/20 hover:border-primary/50 hover:bg-card/50 transition-all'>
            <div className='p-2 bg-primary/20 rounded-lg group-hover:bg-primary/30 transition-colors'>
              <Brain className='w-5 h-5 text-primary' />
            </div>
            <span className='text-sm font-bold text-foreground whitespace-nowrap'>
              IA Personalizada
            </span>
          </div>
          <div className='group flex items-center gap-3 px-4 py-2 rounded-xl bg-card/30 backdrop-blur-sm border border-primary/20 hover:border-primary/50 hover:bg-card/50 transition-all'>
            <div className='p-2 bg-primary/20 rounded-lg group-hover:bg-primary/30 transition-colors'>
              <CheckCircle2 className='w-5 h-5 text-primary' />
            </div>
            <span className='text-sm font-bold text-foreground whitespace-nowrap'>
              Validação Real
            </span>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className='flex flex-col sm:flex-row items-center justify-center gap-4'>
          <Link
            to='/auth/register'
            className='group relative w-full sm:w-auto px-10 py-5 bg-linear-to-r from-primary to-primary-lighter hover:from-primary/90 hover:to-primary text-white text-lg font-bold rounded-xl transition-all shadow-[0_0_40px_rgba(27,100,211,0.5)] hover:shadow-[0_0_60px_rgba(27,100,211,0.7)] hover:scale-105 flex items-center justify-center gap-3'
            aria-label='Criar conta gratuita no MedX Study'
          >
            <span>Começar agora — é grátis</span>
            <ArrowRight
              className='w-5 h-5 group-hover:translate-x-2 transition-transform'
              aria-hidden='true'
            />
            <div className='absolute inset-0 bg-white/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity blur-xl -z-10' />
          </Link>
          <button
            onClick={() => handleScroll('ecosystem')}
            className='w-full sm:w-auto px-10 py-5 bg-background/50 backdrop-blur-sm border-2 border-secondary hover:border-primary text-foreground rounded-xl transition-all font-semibold hover:bg-secondary/10 text-lg'
          >
            Ver como funciona
          </button>
        </div>

        <div className='mt-5'>
          <Link
            to='/auth/login'
            className='text-sm text-muted-foreground hover:text-white transition-colors'
          >
            Já tenho conta &rarr; Entrar
          </Link>
        </div>
      </div>
    </section>
  );
};
