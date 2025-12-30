import { useState, useEffect } from 'react';
import {
  ArtificialIntelligence01Icon as Brain,
  Dna01Icon as Dna,
  Activity01Icon as Activity,
  Layers01Icon as Layers,
  Calendar03Icon as CalendarClock,
  TickDouble01Icon as CheckCircle2,
  ArrowRight01Icon as ArrowRight,
  Menu01Icon as Menu,
  Cancel01Icon as X,
  LockPasswordIcon as Lock,
  Mail01Icon as Mail,
  CallIcon as Phone,
  Location01Icon as MapPin,
  InstagramIcon as Instagram,
  Linkedin01Icon as Linkedin,
  SparklesIcon as Sparkles,
  FlashIcon as Zap,
  SecurityCheckIcon as Shield,
} from 'hugeicons-react';
import medxLogo from '@/assets/images/medx-vertical-branca.png';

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
      {/* Animated Background Layer */}
      <div className='fixed inset-0 -z-50 overflow-hidden'>
        {/* Base gradient */}
        <div className='absolute inset-0 bg-linear-to-br from-background via-card to-background' />

        {/* Floating orbs with blur */}
        <div className='absolute top-0 left-1/4 w-96 h-96 bg-primary/30 rounded-full blur-[120px] animate-float-slow' />
        <div className='absolute top-1/3 right-1/4 w-80 h-80 bg-secondary/20 rounded-full blur-[100px] animate-float-medium' />
        <div className='absolute bottom-1/4 left-1/3 w-72 h-72 bg-primary-lighter/20 rounded-full blur-[90px] animate-float-fast' />

        {/* Gradient orbs */}
        <div className='absolute top-1/2 right-1/3 w-64 h-64 bg-linear-to-br from-primary/20 to-transparent rounded-full blur-3xl animate-pulse-slow' />
        <div className='absolute bottom-1/3 right-1/4 w-56 h-56 bg-linear-to-tl from-secondary/15 to-transparent rounded-full blur-2xl animate-pulse-slower' />

        {/* Radial gradient vignette */}
        <div className='absolute inset-0 bg-gradient-radial from-transparent via-transparent to-background/80' />
      </div>

      {/* Custom CSS animations */}
      <style>{`
        @keyframes float-slow {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -30px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        @keyframes float-medium {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-40px, 40px) scale(1.2); }
        }
        @keyframes float-fast {
          0%, 100% { transform: translate(0, 0) scale(1); }
          25% { transform: translate(20px, -40px) scale(1.15); }
          50% { transform: translate(-30px, -20px) scale(0.85); }
          75% { transform: translate(40px, 30px) scale(1.1); }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.1); }
        }
        @keyframes pulse-slower {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(1.15); }
        }
        @keyframes grid-move {
          0% { transform: translate(0, 0); }
          100% { transform: translate(80px, 80px); }
        }
        @keyframes gradient-x {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg) translateX(100px) rotate(0deg); }
          to { transform: rotate(360deg) translateX(100px) rotate(-360deg); }
        }
        @keyframes spin-reverse {
          from { transform: rotate(0deg) translateX(-80px) rotate(0deg); }
          to { transform: rotate(-360deg) translateX(-80px) rotate(360deg); }
        }
        @keyframes spin-slow-delayed {
          from { transform: rotate(0deg) translateX(100px) rotate(0deg); }
          to { transform: rotate(360deg) translateX(100px) rotate(-360deg); }
        }
        .animate-float-slow { animation: float-slow 20s ease-in-out infinite; }
        .animate-float-medium { animation: float-medium 15s ease-in-out infinite; }
        .animate-float-fast { animation: float-fast 12s ease-in-out infinite; }
        .animate-pulse-slow { animation: pulse-slow 8s ease-in-out infinite; }
        .animate-pulse-slower { animation: pulse-slower 10s ease-in-out infinite; }
        .animate-gradient-x { animation: gradient-x 3s ease infinite; }
        .animate-spin-slow { animation: spin-slow 20s linear infinite; }
        .animate-spin-reverse { animation: spin-reverse 15s linear infinite; }
        .animate-spin-slow-delayed { animation: spin-slow-delayed 25s linear infinite; animation-delay: 1s; }
        .text-shadow-glow { text-shadow: 0 0 40px rgba(27, 100, 211, 0.3); }
      `}</style>

      {/* 1. TOP BAR (Aviso) */}
      <div className='bg-linear-to-r from-primary to-secondary text-xs md:text-sm py-2 text-center font-medium tracking-wide'>
        🚀 Vagas limitadas para a lista de fundadores.{' '}
        <span
          className='underline cursor-pointer hover:text-white/80 transition'
          onClick={() => handleScroll('waitlist')}
        >
          Garantir acesso antecipado.
        </span>
      </div>

      {/* 2. NAVBAR */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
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
            <img src={medxLogo} alt='MedX Study Logo' className='h-6 w-auto' />
          </div>

          {/* Desktop Links */}
          <div className='hidden md:flex items-center gap-8 text-muted-foreground font-medium'>
            <button
              onClick={() => handleScroll('problems')}
              className='hover:text-white transition'
            >
              O Problema
            </button>
            <button
              onClick={() => handleScroll('ecosystem')}
              className='hover:text-white transition'
            >
              O Ecossistema
            </button>
            <button
              onClick={() => handleScroll('genome')}
              className='hover:text-white transition'
            >
              Genome AI
            </button>
            <button
              onClick={() => handleScroll('waitlist')}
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

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className='md:hidden bg-background border-b border-secondary/30 p-6 flex flex-col gap-4'>
            <button
              onClick={() => handleScroll('problems')}
              className='text-left text-muted-foreground'
            >
              O Problema
            </button>
            <button
              onClick={() => handleScroll('ecosystem')}
              className='text-left text-muted-foreground'
            >
              O Ecossistema
            </button>
            <button
              onClick={() => handleScroll('genome')}
              className='text-left text-muted-foreground'
            >
              Genome AI
            </button>
            <button
              onClick={() => handleScroll('waitlist')}
              className='text-center w-full py-3 bg-primary rounded-lg font-bold'
            >
              Lista de Espera
            </button>
          </div>
        )}
      </nav>

      {/* 3. HERO SECTION */}
      <section className='relative px-6 overflow-hidden pt-36 pb-24 flex items-center'>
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
            que une organização inteligente, validação de competência e treino
            de raciocínio clínico.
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
            <button
              onClick={() => handleScroll('waitlist')}
              className='group relative w-full sm:w-auto px-10 py-5 bg-linear-to-r from-primary to-primary-lighter hover:from-primary/90 hover:to-primary text-white text-lg font-bold rounded-xl transition-all shadow-[0_0_40px_rgba(27,100,211,0.5)] hover:shadow-[0_0_60px_rgba(27,100,211,0.7)] hover:scale-105 flex items-center justify-center gap-3'
            >
              <span>Quero Acesso Antecipado</span>
              <ArrowRight className='w-5 h-5 group-hover:translate-x-2 transition-transform' />
              <div className='absolute inset-0 bg-white/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity blur-xl -z-10' />
            </button>
            <button
              onClick={() => handleScroll('ecosystem')}
              className='w-full sm:w-auto px-10 py-5 bg-background/50 backdrop-blur-sm border-2 border-secondary hover:border-primary text-foreground rounded-xl transition-all font-semibold hover:bg-secondary/10 text-lg'
            >
              Ver como funciona
            </button>
          </div>
        </div>
      </section>

      {/* 4. PROBLEM SECTION (Quebra de Padrão) */}
      <section
        id='problems'
        className='py-32 bg-card relative border-y border-secondary/20'
      >
        <div className='max-w-7xl mx-auto px-6'>
          <div className='text-center mb-20'>
            <div className='inline-block px-4 py-2 rounded-full bg-destructive/10 border border-destructive/20 text-destructive text-sm font-bold mb-6'>
              O PROBLEMA
            </div>
            <h2 className='text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight'>
              O modelo tradicional{' '}
              <span className='text-destructive'>falhou</span> com você
            </h2>
            <p className='text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed'>
              Estudar medicina não deveria ser um ciclo de estresse constante e
              "ilusão de competência".
            </p>
          </div>

          <div className='grid md:grid-cols-2 lg:grid-cols-4 gap-6'>
            <ProblemCard
              icon={<Brain className='w-8 h-8 text-red-500' />}
              title='Ilusão de Competência'
              desc='Você lê, grifa e resume. Sente que entendeu. Mas na hora H, trava. Acumular informação não é construir raciocínio.'
            />
            <ProblemCard
              icon={<Layers className='w-8 h-8 text-orange-500' />}
              title='Cemitério de PDFs'
              desc='Ferramentas fragmentadas criam um caos digital. Seus resumos viram arquivos mortos impossíveis de revisar.'
            />
            <ProblemCard
              icon={<Activity className='w-8 h-8 text-yellow-500' />}
              title='A Mentira do Score'
              desc="Acertar 80% das questões no 'chute' ou eliminação cria uma falsa segurança que cai por terra na prática real."
            />
            <ProblemCard
              icon={<CalendarClock className='w-8 h-8 text-purple-500' />}
              title='Planejamento Irreal'
              desc='Cronogramas rígidos que ignoram seus plantões e a vida real, gerando apenas culpa e acúmulo de matéria.'
            />
          </div>
        </div>
      </section>

      {/* 5. SOLUTION (The Ecosystem) */}
      <section id='ecosystem' className='py-32 px-6 relative overflow-hidden'>
        {/* Background decoration */}
        <div className='absolute top-0 left-0 w-full h-full bg-linear-to-b from-background via-transparent to-background pointer-events-none' />

        <div className='max-w-7xl mx-auto relative z-10'>
          <div className='text-center mb-20'>
            <div className='inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-bold mb-6'>
              ARQUITETURA DE APRENDIZADO
            </div>
            <h3 className='text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight'>
              Não somos um cursinho.
              <br />
              <span className='text-transparent bg-clip-text bg-linear-to-r from-primary to-primary-lighter'>
                Somos um organismo vivo.
              </span>
            </h3>
            <p className='text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed'>
              5 módulos integrados que trabalham juntos para transformar a forma
              como você estuda e domina a medicina.
            </p>
          </div>

          {/* Ecosystem Visual Overview */}
          <div className='mb-24'>
            <div className='bg-linear-to-br from-card/80 to-secondary/5 backdrop-blur-sm border border-secondary/30 rounded-3xl p-8 md:p-12 shadow-xl shadow-primary/5'>
              <div className='grid md:grid-cols-5 gap-6 mb-8'>
                <div className='text-center'>
                  <div className='w-20 h-20 rounded-2xl bg-linear-to-br from-emerald-600 to-teal-600 flex items-center justify-center mx-auto mb-3'>
                    <Layers className='w-10 h-10 text-white' />
                  </div>
                  <h4 className='font-bold text-white mb-1'>NOTES</h4>
                  <p className='text-xs text-muted-foreground'>Organização</p>
                </div>
                <div className='text-center'>
                  <div className='w-20 h-20 rounded-2xl bg-linear-to-br from-blue-600 to-indigo-600 flex items-center justify-center mx-auto mb-3'>
                    <Brain className='w-10 h-10 text-white' />
                  </div>
                  <h4 className='font-bold text-white mb-1'>THINK</h4>
                  <p className='text-xs text-muted-foreground'>Raciocínio</p>
                </div>
                <div className='text-center'>
                  <div className='w-20 h-20 rounded-2xl bg-linear-to-br from-orange-500 to-red-500 flex items-center justify-center mx-auto mb-3'>
                    <CheckCircle2 className='w-10 h-10 text-white' />
                  </div>
                  <h4 className='font-bold text-white mb-1'>TEST</h4>
                  <p className='text-xs text-muted-foreground'>Validação</p>
                </div>
                <div className='text-center'>
                  <div className='w-20 h-20 rounded-2xl bg-linear-to-br from-pink-600 to-purple-600 flex items-center justify-center mx-auto mb-3'>
                    <Activity className='w-10 h-10 text-white' />
                  </div>
                  <h4 className='font-bold text-white mb-1'>SIM</h4>
                  <p className='text-xs text-muted-foreground'>Simulação</p>
                </div>
                <div className='text-center'>
                  <div className='w-20 h-20 rounded-2xl bg-linear-to-br from-primary to-primary-lighter flex items-center justify-center mx-auto mb-3'>
                    <CalendarClock className='w-10 h-10 text-white' />
                  </div>
                  <h4 className='font-bold text-white mb-1'>FLOW</h4>
                  <p className='text-xs text-muted-foreground'>Adaptativo</p>
                </div>
              </div>
              <div className='h-1 bg-linear-to-r from-emerald-600 via-blue-600 via-orange-500 via-pink-600 to-primary rounded-full' />
            </div>
          </div>

          {/* Modules Details */}
          <div className='space-y-20'>
            {/* Module 1: NOTES */}
            <div className='grid lg:grid-cols-2 gap-12 items-center'>
              <div className='space-y-6'>
                <div className='inline-flex items-center gap-2 px-4 py-2 rounded-full bg-linear-to-r from-emerald-600 to-teal-600 text-white text-sm font-bold'>
                  <Layers className='w-4 h-4' />
                  Módulo NOTES
                </div>
                <h3 className='text-3xl md:text-4xl font-bold leading-tight'>
                  Transforme o caos em memória.
                </h3>
                <p className='text-lg text-muted-foreground leading-relaxed'>
                  O fim do resumo passivo. O sistema ajuda a cristalizar o
                  conhecimento. Seu input bagunçado vira um output estruturado
                  automaticamente.
                </p>
                <p className='text-muted-foreground'>
                  Pronto para revisão ativa e flashcards integrados.
                </p>
                <ul className='space-y-3'>
                  <li className='flex items-center gap-3'>
                    <CheckCircle2 className='w-5 h-5 text-emerald-500 shrink-0' />
                    <span className='text-foreground'>
                      Editor Markdown avançado
                    </span>
                  </li>
                  <li className='flex items-center gap-3'>
                    <CheckCircle2 className='w-5 h-5 text-emerald-500 shrink-0' />
                    <span className='text-foreground'>
                      Estruturação automática por IA
                    </span>
                  </li>
                  <li className='flex items-center gap-3'>
                    <CheckCircle2 className='w-5 h-5 text-emerald-500 shrink-0' />
                    <span className='text-foreground'>
                      Flashcards gerados automaticamente
                    </span>
                  </li>
                </ul>
              </div>
              <div className='bg-linear-to-br from-emerald-600/10 to-teal-600/10 backdrop-blur-sm border border-emerald-500/20 rounded-3xl p-8 relative overflow-hidden hover:border-emerald-500/40 transition-all duration-300 hover:scale-105 group'>
                <div className='absolute inset-0 bg-linear-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity' />
                <div className='relative space-y-6'>
                  {/* Icon Header */}
                  <div className='flex items-center justify-center'>
                    <div className='relative'>
                      <div className='absolute inset-0 bg-emerald-500/30 blur-xl rounded-full group-hover:blur-2xl transition-all' />
                      <Layers className='relative w-20 h-20 text-emerald-500 group-hover:scale-110 transition-transform duration-300' />
                    </div>
                  </div>

                  {/* Features Grid */}
                  <div className='space-y-3'>
                    <div className='flex items-center gap-3 bg-background/50 rounded-xl p-3 border border-emerald-500/10'>
                      <div className='w-2 h-2 rounded-full bg-emerald-500 animate-pulse' />
                      <span className='text-xs font-semibold text-emerald-400'>
                        Editor Markdown
                      </span>
                    </div>
                    <div className='flex items-center gap-3 bg-background/50 rounded-xl p-3 border border-emerald-500/10'>
                      <div
                        className='w-2 h-2 rounded-full bg-emerald-500 animate-pulse'
                        style={{ animationDelay: '0.2s' }}
                      />
                      <span className='text-xs font-semibold text-emerald-400'>
                        IA Structure
                      </span>
                    </div>
                    <div className='flex items-center gap-3 bg-background/50 rounded-xl p-3 border border-emerald-500/10'>
                      <div
                        className='w-2 h-2 rounded-full bg-emerald-500 animate-pulse'
                        style={{ animationDelay: '0.4s' }}
                      />
                      <span className='text-xs font-semibold text-emerald-400'>
                        Flashcards Auto
                      </span>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className='pt-4 border-t border-emerald-500/20'>
                    <div className='text-center'>
                      <div className='text-2xl font-bold text-emerald-400 mb-1'>
                        100%
                      </div>
                      <div className='text-xs text-muted-foreground'>
                        Organização
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Module 2: THINK */}
            <div className='grid lg:grid-cols-2 gap-12 items-center'>
              <div className='bg-linear-to-br from-blue-600/10 to-indigo-600/10 backdrop-blur-sm border border-blue-500/20 rounded-3xl p-8 relative overflow-hidden order-2 lg:order-1 hover:border-blue-500/40 transition-all duration-300 hover:scale-105 group'>
                <div className='absolute inset-0 bg-linear-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity' />
                <div className='relative space-y-6'>
                  {/* Icon Header */}
                  <div className='flex items-center justify-center'>
                    <div className='relative'>
                      <div className='absolute inset-0 bg-blue-500/30 blur-xl rounded-full group-hover:blur-2xl transition-all' />
                      <Brain className='relative w-20 h-20 text-blue-500 group-hover:scale-110 transition-transform duration-300' />
                    </div>
                  </div>

                  {/* Thought Process */}
                  <div className='space-y-3'>
                    <div className='flex items-center gap-2 bg-background/50 rounded-lg p-2 border border-blue-500/10'>
                      <div className='w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0'>
                        <span className='text-xs font-bold text-blue-400'>
                          1
                        </span>
                      </div>
                      <span className='text-xs text-blue-300'>Causa</span>
                    </div>
                    <div className='flex items-center justify-center'>
                      <ArrowRight className='w-4 h-4 text-blue-500/50' />
                    </div>
                    <div className='flex items-center gap-2 bg-background/50 rounded-lg p-2 border border-blue-500/10'>
                      <div className='w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0'>
                        <span className='text-xs font-bold text-blue-400'>
                          2
                        </span>
                      </div>
                      <span className='text-xs text-blue-300'>Mecanismo</span>
                    </div>
                    <div className='flex items-center justify-center'>
                      <ArrowRight className='w-4 h-4 text-blue-500/50' />
                    </div>
                    <div className='flex items-center gap-2 bg-background/50 rounded-lg p-2 border border-blue-500/10'>
                      <div className='w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0'>
                        <span className='text-xs font-bold text-blue-400'>
                          3
                        </span>
                      </div>
                      <span className='text-xs text-blue-300'>Sintoma</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className='space-y-6 order-1 lg:order-2'>
                <div className='inline-flex items-center gap-2 px-4 py-2 rounded-full bg-linear-to-r from-blue-600 to-indigo-600 text-white text-sm font-bold'>
                  <Brain className='w-4 h-4' />
                  Módulo THINK
                </div>
                <h3 className='text-3xl md:text-4xl font-bold leading-tight'>
                  Ensina a pensar, não decorar.
                </h3>
                <p className='text-lg text-muted-foreground leading-relaxed'>
                  O THINK não te dá respostas prontas. É uma conversa guiada por
                  IA que força você a construir a lógica:{' '}
                  <strong className='text-white'>
                    Causa → Mecanismo → Sintoma
                  </strong>
                  .
                </p>
                <p className='text-muted-foreground'>
                  Saia do "Li, então sei" para o "Sei explicar o porquê".
                </p>
                <ul className='space-y-3'>
                  <li className='flex items-center gap-3'>
                    <CheckCircle2 className='w-5 h-5 text-blue-500 shrink-0' />
                    <span className='text-foreground'>
                      Construção de raciocínio causal
                    </span>
                  </li>
                  <li className='flex items-center gap-3'>
                    <CheckCircle2 className='w-5 h-5 text-blue-500 shrink-0' />
                    <span className='text-foreground'>
                      Conversas guiadas por IA
                    </span>
                  </li>
                  <li className='flex items-center gap-3'>
                    <CheckCircle2 className='w-5 h-5 text-blue-500 shrink-0' />
                    <span className='text-foreground'>
                      Zero decoreba, 100% compreensão
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Module 3: TEST */}
            <div className='grid lg:grid-cols-2 gap-12 items-center'>
              <div className='space-y-6'>
                <div className='inline-flex items-center gap-2 px-4 py-2 rounded-full bg-linear-to-r from-orange-500 to-red-500 text-white text-sm font-bold'>
                  <CheckCircle2 className='w-4 h-4' />
                  Módulo TEST
                </div>
                <h3 className='text-3xl md:text-4xl font-bold leading-tight'>
                  Pare de mentir para si mesmo.
                </h3>
                <p className='text-lg text-muted-foreground leading-relaxed'>
                  O TEST não serve para dar nota, serve para{' '}
                  <strong className='text-white'>auditar sua segurança</strong>.
                  Você indica se acertou "com certeza" ou "no chute".
                </p>
                <p className='text-muted-foreground'>
                  O sistema ignora a sorte e mede sua competência real.
                </p>
                <ul className='space-y-3'>
                  <li className='flex items-center gap-3'>
                    <CheckCircle2 className='w-5 h-5 text-orange-500 shrink-0' />
                    <span className='text-foreground'>
                      Auditoria de confiança
                    </span>
                  </li>
                  <li className='flex items-center gap-3'>
                    <CheckCircle2 className='w-5 h-5 text-orange-500 shrink-0' />
                    <span className='text-foreground'>
                      Detecção inteligente de "chute"
                    </span>
                  </li>
                  <li className='flex items-center gap-3'>
                    <CheckCircle2 className='w-5 h-5 text-orange-500 shrink-0' />
                    <span className='text-foreground'>
                      Mapeamento preciso de lacunas
                    </span>
                  </li>
                </ul>
              </div>
              <div className='bg-linear-to-br from-orange-500/10 to-red-500/10 backdrop-blur-sm border border-orange-500/20 rounded-3xl p-8 relative overflow-hidden hover:border-orange-500/40 transition-all duration-300 hover:scale-105 group'>
                <div className='absolute inset-0 bg-linear-to-br from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity' />
                <div className='relative space-y-6'>
                  {/* Icon Header */}
                  <div className='flex items-center justify-center'>
                    <div className='relative'>
                      <div className='absolute inset-0 bg-orange-500/30 blur-xl rounded-full group-hover:blur-2xl transition-all' />
                      <CheckCircle2 className='relative w-20 h-20 text-orange-500 group-hover:scale-110 transition-transform duration-300' />
                    </div>
                  </div>

                  {/* Confidence Levels */}
                  <div className='space-y-3'>
                    <div className='bg-background/50 rounded-xl p-3 border border-orange-500/10'>
                      <div className='flex items-center justify-between mb-2'>
                        <span className='text-xs font-semibold text-orange-400'>
                          Certeza
                        </span>
                        <span className='text-xs text-green-400 font-bold'>
                          85%
                        </span>
                      </div>
                      <div className='h-2 bg-background rounded-full overflow-hidden'>
                        <div
                          className='h-full bg-linear-to-r from-green-500 to-green-400 rounded-full'
                          style={{ width: '85%' }}
                        />
                      </div>
                    </div>
                    <div className='bg-background/50 rounded-xl p-3 border border-orange-500/10'>
                      <div className='flex items-center justify-between mb-2'>
                        <span className='text-xs font-semibold text-orange-400'>
                          Chute
                        </span>
                        <span className='text-xs text-red-400 font-bold'>
                          15%
                        </span>
                      </div>
                      <div className='h-2 bg-background rounded-full overflow-hidden'>
                        <div
                          className='h-full bg-linear-to-r from-red-500 to-red-400 rounded-full'
                          style={{ width: '15%' }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Accuracy */}
                  <div className='pt-4 border-t border-orange-500/20'>
                    <div className='text-center'>
                      <div className='text-2xl font-bold text-orange-400 mb-1'>
                        Real
                      </div>
                      <div className='text-xs text-muted-foreground'>
                        Competência
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Module 4: SIM */}
            <div className='grid lg:grid-cols-2 gap-12 items-center'>
              <div className='bg-linear-to-br from-pink-600/10 to-purple-600/10 backdrop-blur-sm border border-pink-500/20 rounded-3xl p-8 relative overflow-hidden order-2 lg:order-1 hover:border-pink-500/40 transition-all duration-300 hover:scale-105 group'>
                <div className='absolute inset-0 bg-linear-to-br from-pink-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity' />
                <div className='relative space-y-6'>
                  {/* Icon Header */}
                  <div className='flex items-center justify-center'>
                    <div className='relative'>
                      <div className='absolute inset-0 bg-pink-500/30 blur-xl rounded-full group-hover:blur-2xl transition-all' />
                      <Activity className='relative w-20 h-20 text-pink-500 group-hover:scale-110 transition-transform duration-300' />
                    </div>
                  </div>

                  {/* Simulation Levels */}
                  <div className='space-y-3'>
                    <div className='bg-background/50 rounded-xl p-3 border border-pink-500/10 border-l-4 border-l-pink-500'>
                      <div className='flex items-center gap-2'>
                        <div className='w-2 h-2 rounded-full bg-pink-500' />
                        <span className='text-xs font-semibold text-pink-300'>
                          Caso Clínico
                        </span>
                      </div>
                    </div>
                    <div className='bg-background/50 rounded-xl p-3 border border-pink-500/10 border-l-4 border-l-purple-500'>
                      <div className='flex items-center gap-2'>
                        <div className='w-2 h-2 rounded-full bg-purple-500' />
                        <span className='text-xs font-semibold text-purple-300'>
                          Raciocínio
                        </span>
                      </div>
                    </div>
                    <div className='bg-background/50 rounded-xl p-3 border border-pink-500/10 border-l-4 border-l-pink-600'>
                      <div className='flex items-center gap-2'>
                        <div className='w-2 h-2 rounded-full bg-pink-600' />
                        <span className='text-xs font-semibold text-pink-400'>
                          Conduta
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Level Indicator */}
                  <div className='pt-4 border-t border-pink-500/20'>
                    <div className='flex items-center justify-center gap-1'>
                      {[1, 2, 3, 4, 5].map((level) => (
                        <div
                          key={level}
                          className={`w-2 h-6 rounded-full ${level <= 3 ? 'bg-pink-500' : 'bg-pink-500/20'}`}
                        />
                      ))}
                    </div>
                    <div className='text-xs text-center text-muted-foreground mt-2'>
                      Nível Adaptativo
                    </div>
                  </div>
                </div>
              </div>
              <div className='space-y-6 order-1 lg:order-2'>
                <div className='inline-flex items-center gap-2 px-4 py-2 rounded-full bg-linear-to-r from-pink-600 to-purple-600 text-white text-sm font-bold'>
                  <Activity className='w-4 h-4' />
                  Módulo SIM
                </div>
                <h3 className='text-3xl md:text-4xl font-bold leading-tight'>
                  O paciente não leu o livro.
                </h3>
                <p className='text-lg text-muted-foreground leading-relaxed'>
                  Saber a doença é fácil. Entender o doente é difícil. Treine
                  com simulações clínicas adaptativas que evoluem do básico ao
                  prático.
                </p>
                <p className='text-muted-foreground'>
                  Do mecanismo à tomada de decisão real.
                </p>
                <ul className='space-y-3'>
                  <li className='flex items-center gap-3'>
                    <CheckCircle2 className='w-5 h-5 text-pink-500 shrink-0' />
                    <span className='text-foreground'>
                      Casos clínicos reais
                    </span>
                  </li>
                  <li className='flex items-center gap-3'>
                    <CheckCircle2 className='w-5 h-5 text-pink-500 shrink-0' />
                    <span className='text-foreground'>
                      Níveis de dificuldade adaptativos
                    </span>
                  </li>
                  <li className='flex items-center gap-3'>
                    <CheckCircle2 className='w-5 h-5 text-pink-500 shrink-0' />
                    <span className='text-foreground'>
                      Feedback detalhado de conduta
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Module 5: FLOW (NEW) */}
            <div className='grid lg:grid-cols-2 gap-12 items-center'>
              <div className='space-y-6'>
                <div className='inline-flex items-center gap-2 px-4 py-2 rounded-full bg-linear-to-r from-primary to-primary-lighter text-white text-sm font-bold'>
                  <CalendarClock className='w-4 h-4' />
                  Módulo FLOW
                </div>
                <h3 className='text-3xl md:text-4xl font-bold leading-tight'>
                  Seu estudo se adapta à sua vida.
                </h3>
                <p className='text-lg text-muted-foreground leading-relaxed'>
                  O FLOW é o cérebro que conecta todos os módulos. Ele entende
                  sua rotina, seu cansaço, seus plantões, e{' '}
                  <strong className='text-white'>
                    reorganiza seu plano em tempo real
                  </strong>
                  .
                </p>
                <p className='text-muted-foreground'>
                  Chega de culpa por não seguir cronogramas rígidos. O sistema
                  se ajusta a você, não o contrário.
                </p>
                <ul className='space-y-3'>
                  <li className='flex items-center gap-3'>
                    <CheckCircle2 className='w-5 h-5 text-primary shrink-0' />
                    <span className='text-foreground'>
                      Agenda inteligente e flexível
                    </span>
                  </li>
                  <li className='flex items-center gap-3'>
                    <CheckCircle2 className='w-5 h-5 text-primary shrink-0' />
                    <span className='text-foreground'>
                      Ajuste automático de carga
                    </span>
                  </li>
                  <li className='flex items-center gap-3'>
                    <CheckCircle2 className='w-5 h-5 text-primary shrink-0' />
                    <span className='text-foreground'>
                      Prevenção de burnout
                    </span>
                  </li>
                </ul>
              </div>
              <div className='bg-linear-to-br from-primary/10 to-primary-lighter/10 backdrop-blur-sm border border-primary/20 rounded-3xl p-8 relative overflow-hidden hover:border-primary/40 transition-all duration-300 hover:scale-105 group'>
                <div className='absolute inset-0 bg-linear-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity' />
                <div className='relative space-y-6'>
                  {/* Icon Header */}
                  <div className='flex items-center justify-center'>
                    <div className='relative'>
                      <div className='absolute inset-0 bg-primary/30 blur-xl rounded-full group-hover:blur-2xl transition-all' />
                      <CalendarClock className='relative w-20 h-20 text-primary group-hover:scale-110 transition-transform duration-300' />
                    </div>
                  </div>

                  {/* Schedule Cards */}
                  <div className='space-y-2'>
                    <div className='bg-background/50 rounded-lg p-2.5 border border-primary/10'>
                      <div className='flex items-center gap-2 mb-1'>
                        <div className='w-1 h-8 bg-primary rounded-full' />
                        <div className='flex-1'>
                          <div className='text-xs font-semibold text-primary'>
                            09:00 - 11:00
                          </div>
                          <div className='text-[10px] text-muted-foreground'>
                            Cardiologia • NOTES
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className='bg-background/50 rounded-lg p-2.5 border border-primary/10'>
                      <div className='flex items-center gap-2 mb-1'>
                        <div className='w-1 h-8 bg-primary/60 rounded-full' />
                        <div className='flex-1'>
                          <div className='text-xs font-semibold text-primary/80'>
                            14:00 - 15:30
                          </div>
                          <div className='text-[10px] text-muted-foreground'>
                            Questões • TEST
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className='bg-background/50 rounded-lg p-2.5 border border-primary/10'>
                      <div className='flex items-center gap-2 mb-1'>
                        <div className='w-1 h-8 bg-primary/40 rounded-full' />
                        <div className='flex-1'>
                          <div className='text-xs font-semibold text-primary/60'>
                            19:00 - 20:00
                          </div>
                          <div className='text-[10px] text-muted-foreground'>
                            Revisão • THINK
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Status */}
                  <div className='pt-4 border-t border-primary/20'>
                    <div className='flex items-center justify-center gap-2'>
                      <div className='w-2 h-2 rounded-full bg-green-500 animate-pulse' />
                      <span className='text-xs text-muted-foreground'>
                        Adaptando...
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* 6. GENOME AI SECTION */}
      <section id='genome' className='py-32 bg-card relative overflow-hidden'>
        {/* Glow Effect */}
        <div className='absolute inset-0 bg-linear-to-b from-transparent via-primary/10 to-transparent pointer-events-none' />
        <div className='absolute top-20 right-10 w-96 h-96 bg-primary/20 rounded-full blur-[120px]' />
        <div className='absolute bottom-20 left-10 w-96 h-96 bg-secondary/20 rounded-full blur-[120px]' />

        <div className='max-w-6xl mx-auto px-6 relative z-10'>
          {/* Header */}
          <div className='text-center mb-20'>
            <div className='mb-8 flex justify-center'>
              <div className='relative'>
                <div className='absolute inset-0 bg-primary/30 blur-3xl rounded-full animate-pulse' />
                <div className='relative bg-linear-to-br from-card/80 to-card/40 backdrop-blur-xl border-2 border-primary/30 rounded-3xl p-8'>
                  <Dna className='w-20 h-20 text-primary' />
                </div>
              </div>
            </div>
            <div className='inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-bold mb-6'>
              INTELIGÊNCIA ARTIFICIAL
            </div>
            <h2 className='text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight'>
              Conheça o{' '}
              <span className='text-transparent bg-clip-text bg-linear-to-r from-primary to-primary-lighter'>
                GENOME
              </span>
            </h2>
            <p className='text-xl md:text-2xl text-white font-semibold mb-6'>
              Sua inteligência artificial pessoal de aprendizado
            </p>
            <p className='text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed italic'>
              "A inteligência verdadeira é silenciosa. Ela não grita, não pune e
              não julga. Ela observa, entende e cuida."
            </p>
          </div>

          <div className='mb-20'>
            <div className='grid md:grid-cols-2 gap-8'>
              <div className='bg-linear-to-br from-card/50 to-card/30 backdrop-blur-sm border border-secondary/30 rounded-2xl p-8 pt-10 hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/10'>
                <div className='flex items-start gap-4 mb-4'>
                  <div className='w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0'>
                    <Brain className='w-6 h-6 text-primary' />
                  </div>
                  <div>
                    <h4 className='text-xl font-bold text-white mb-2'>
                      Mapeamento Cognitivo
                    </h4>
                    <p className='text-muted-foreground'>
                      A cada interação — questão respondida, nota criada,
                      simulação realizada — o GENOME coleta dados sobre como
                      você aprende.
                    </p>
                  </div>
                </div>
                <ul className='space-y-2 text-sm text-muted-foreground ml-16'>
                  <li className='flex items-center gap-2'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary' />
                    Quais tópicos você domina
                  </li>
                  <li className='flex items-center gap-2'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary' />
                    Onde você trava consistentemente
                  </li>
                  <li className='flex items-center gap-2'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary' />
                    Padrões de erro e confusão
                  </li>
                </ul>
              </div>
              <div className='bg-linear-to-br from-card/50 to-card/30 backdrop-blur-sm border border-secondary/30 rounded-2xl p-8 pt-10 hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/10'>
                <div className='flex items-start gap-4 mb-4'>
                  <div className='w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0'>
                    <Activity className='w-6 h-6 text-primary' />
                  </div>
                  <div>
                    <h4 className='text-xl font-bold text-white mb-2'>
                      Análise Profunda
                    </h4>
                    <p className='text-muted-foreground'>
                      O sistema não apenas registra acertos e erros — ele
                      entende o <strong className='text-white'>porquê</strong>{' '}
                      por trás de cada resposta.
                    </p>
                  </div>
                </div>
                <ul className='space-y-2 text-sm text-muted-foreground ml-16'>
                  <li className='flex items-center gap-2'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary' />
                    Você acertou por conhecimento ou sorte?
                  </li>
                  <li className='flex items-center gap-2'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary' />
                    Qual conceito base está faltando?
                  </li>
                  <li className='flex items-center gap-2'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary' />
                    Quais conexões você ainda não fez?
                  </li>
                </ul>
              </div>
              <div className='bg-linear-to-br from-card/50 to-card/30 backdrop-blur-sm border border-secondary/30 rounded-2xl p-8 pt-10 hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/10'>
                <div className='flex items-start gap-4 mb-4'>
                  <div className='w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0'>
                    <Zap className='w-6 h-6 text-primary' />
                  </div>
                  <div>
                    <h4 className='text-xl font-bold text-white mb-2'>
                      Adaptação Inteligente
                    </h4>
                    <p className='text-muted-foreground'>
                      Com base no seu perfil único, o GENOME cria um plano de
                      estudos que evolui em tempo real.
                    </p>
                  </div>
                </div>
                <ul className='space-y-2 text-sm text-muted-foreground ml-16'>
                  <li className='flex items-center gap-2'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary' />
                    Revisões personalizadas
                  </li>
                  <li className='flex items-center gap-2'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary' />
                    Conteúdo no momento certo
                  </li>
                  <li className='flex items-center gap-2'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary' />
                    Ajuste de dificuldade progressivo
                  </li>
                </ul>
              </div>

              <div className='bg-linear-to-br from-card/50 to-card/30 backdrop-blur-sm border border-secondary/30 rounded-2xl p-8 pt-10 hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/10'>
                <div className='flex items-start gap-4 mb-4'>
                  <div className='w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0'>
                    <Sparkles className='w-6 h-6 text-primary' />
                  </div>
                  <div>
                    <h4 className='text-xl font-bold text-white mb-2'>
                      Evolução Contínua
                    </h4>
                    <p className='text-muted-foreground'>
                      Quanto mais você usa, mais inteligente o GENOME se torna —
                      para você.
                    </p>
                  </div>
                </div>
                <ul className='space-y-2 text-sm text-muted-foreground ml-16'>
                  <li className='flex items-center gap-2'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary' />
                    Previsão de dificuldades futuras
                  </li>
                  <li className='flex items-center gap-2'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary' />
                    Otimização do tempo de estudo
                  </li>
                  <li className='flex items-center gap-2'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary' />
                    Insights sobre sua evolução
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id='waitlist' className='relative py-32 px-6 overflow-hidden'>
        <div className='absolute inset-0 bg-linear-to-b from-background via-primary/10 to-background' />
        <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-250 h-250 bg-primary/20 rounded-full blur-[150px]' />

        <div className='max-w-6xl mx-auto relative z-10'>
          <div className='grid lg:grid-cols-5 gap-8 items-start'>
            <div className='lg:col-span-2 space-y-8'>
              <div>
                <h3 className='text-3xl md:text-4xl font-bold leading-tight mb-6'>
                  Você está cansado de{' '}
                  <span className='text-primary'>fingir que entende?</span>
                </h3>
                <p className='text-lg text-muted-foreground leading-relaxed'>
                  Todos os dias você consome horas de conteúdo. Assiste aulas,
                  faz resumos coloridos, grifa PDFs...
                </p>
              </div>

              <div>
                <h3 className='text-2xl md:text-3xl font-bold leading-tight mb-4'>
                  Mas na prova, <span className='text-destructive'>trava.</span>
                </h3>
                <p className='text-lg text-muted-foreground leading-relaxed'>
                  Porque você não aprendeu a{' '}
                  <strong className='text-white'>pensar</strong>. Você decorou.
                  E decorar não salva vidas.
                </p>
              </div>

              <div>
                <h3 className='text-2xl md:text-3xl font-bold leading-tight mb-4'>
                  O problema não é <span className='text-primary'>você.</span>
                </h3>
                <p className='text-lg text-muted-foreground leading-relaxed'>
                  É o sistema. Ninguém te ensinou a construir raciocínio
                  clínico. Te encheram de informação e esperaram que você "desse
                  um jeito".
                </p>
              </div>

              <div className='border-l-4 border-primary pl-6 py-4 bg-primary/5 rounded-r-xl'>
                <p className='text-xl font-semibold text-white mb-2'>
                  Chegou a hora de mudar isso.
                </p>
                <p className='text-muted-foreground'>
                  A MedXStudy foi criada por quem passou por isso e decidiu que
                  tinha que existir um jeito melhor.
                </p>
              </div>
            </div>

            <div className='lg:col-span-3'>
              <div className='bg-card border border-secondary/30 rounded-2xl p-8 md:p-10 shadow-[0_0_50px_rgba(27,100,211,0.3)] relative overflow-hidden'>
                <div className='absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl' />
                <div className='absolute bottom-0 left-0 w-40 h-40 bg-secondary/10 rounded-full blur-3xl' />

                <div className='relative z-10'>
                  <h3 className='text-2xl md:text-3xl font-bold mb-2'>
                    Cadastre-se agora
                  </h3>
                  <p className='text-muted-foreground mb-8'>
                    Preencha o formulário e garanta sua posição entre os
                    fundadores.
                  </p>

                  <form
                    className='space-y-5'
                    onSubmit={(e) => e.preventDefault()}
                  >
                    <div>
                      <label className='block text-sm font-semibold text-white mb-2'>
                        Nome Completo *
                      </label>
                      <input
                        type='text'
                        required
                        className='w-full bg-background border-2 border-secondary rounded-xl px-4 py-3.5 text-white placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all'
                        placeholder='Dr(a). Seu Nome'
                      />
                    </div>

                    <div className='grid md:grid-cols-2 gap-5'>
                      <div>
                        <label className='block text-sm font-semibold text-white mb-2'>
                          E-mail Institucional *
                        </label>
                        <input
                          type='email'
                          required
                          className='w-full bg-background border-2 border-secondary rounded-xl px-4 py-3.5 text-white placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all'
                          placeholder='seuemail@universidade.edu.br'
                        />
                      </div>

                      <div>
                        <label className='block text-sm font-semibold text-white mb-2'>
                          WhatsApp (com DDD) *
                        </label>
                        <input
                          type='tel'
                          required
                          className='w-full bg-background border-2 border-secondary rounded-xl px-4 py-3.5 text-white placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all'
                          placeholder='(11) 99999-9999'
                        />
                      </div>
                    </div>

                    <div className='grid md:grid-cols-2 gap-5'>
                      <div>
                        <label className='block text-sm font-semibold text-white mb-2'>
                          Universidade *
                        </label>
                        <input
                          type='text'
                          required
                          className='w-full bg-background border-2 border-secondary rounded-xl px-4 py-3.5 text-white placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all'
                          placeholder='Ex: USP, UNIFESP...'
                        />
                      </div>

                      <div>
                        <label className='block text-sm font-semibold text-white mb-2'>
                          Período Atual *
                        </label>
                        <select
                          required
                          className='w-full bg-background border-2 border-secondary rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all'
                        >
                          <option value=''>Selecione</option>
                          <option>1º Semestre</option>
                          <option>2º Semestre</option>
                          <option>3º Semestre</option>
                          <option>4º Semestre</option>
                          <option>5º Semestre</option>
                          <option>6º Semestre</option>
                          <option>7º Semestre</option>
                          <option>8º Semestre</option>
                          <option>9º Semestre</option>
                          <option>10º Semestre</option>
                          <option>11º Semestre</option>
                          <option>12º Semestre</option>
                          <option>Médico(a) Formado(a)</option>
                          <option>Residente</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className='block text-sm font-semibold text-white mb-2'>
                        Qual seu maior desafio nos estudos?
                      </label>
                      <textarea
                        rows={3}
                        className='w-full bg-background border-2 border-secondary rounded-xl px-4 py-3.5 text-white placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all resize-none'
                        placeholder='Conte-nos brevemente...'
                      />
                    </div>

                    <button
                      type='submit'
                      className='w-full py-4 bg-linear-to-r from-primary to-primary-lighter hover:from-primary/90 hover:to-primary text-white font-bold rounded-xl transition-all shadow-[0_0_30px_rgba(27,100,211,0.4)] hover:shadow-[0_0_40px_rgba(27,100,211,0.6)] text-lg flex items-center justify-center gap-2 group mt-2'
                    >
                      Garantir Minha Vaga de Fundador
                      <ArrowRight className='w-5 h-5 group-hover:translate-x-1 transition-transform' />
                    </button>

                    {/* Security Notice */}
                    <div className='flex items-center justify-center gap-6 pt-4 text-xs text-muted-foreground'>
                      <div className='flex items-center gap-1.5'>
                        <Shield className='w-4 h-4 text-primary' />
                        <span>100% Seguro</span>
                      </div>
                      <div className='flex items-center gap-1.5'>
                        <Lock className='w-4 h-4 text-primary' />
                        <span>Dados Protegidos</span>
                      </div>
                      <div className='flex items-center gap-1.5'>
                        <Mail className='w-4 h-4 text-primary' />
                        <span>Zero Spam</span>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className='bg-card border-t border-secondary/30 pt-20 pb-8 px-6'>
        <div className='max-w-7xl mx-auto'>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16'>
            <div className='space-y-4'>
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
              <p className='text-sm text-muted-foreground leading-relaxed'>
                O primeiro Ecossistema Cognitivo para estudantes de medicina.
                Study Different. Think Smart. Care Better.
              </p>
              <div className='flex gap-3 pt-2'>
                <a
                  href='https://instagram.com/medxstudy'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='w-10 h-10 rounded-lg bg-secondary/20 border border-secondary/30 flex items-center justify-center hover:bg-primary hover:border-primary transition-all group'
                >
                  <Instagram className='w-5 h-5 text-muted-foreground group-hover:text-white transition-colors' />
                </a>
                <a
                  href='https://linkedin.com/company/medxstudy'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='w-10 h-10 rounded-lg bg-secondary/20 border border-secondary/30 flex items-center justify-center hover:bg-primary hover:border-primary transition-all group'
                >
                  <Linkedin className='w-5 h-5 text-muted-foreground group-hover:text-white transition-colors' />
                </a>
              </div>
            </div>

            <div>
              <h4 className='font-bold text-white mb-4'>Navegação</h4>
              <ul className='space-y-3'>
                <li>
                  <button
                    onClick={() => handleScroll('problems')}
                    className='text-sm text-muted-foreground hover:text-primary transition'
                  >
                    O Problema
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => handleScroll('ecosystem')}
                    className='text-sm text-muted-foreground hover:text-primary transition'
                  >
                    O Ecossistema
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => handleScroll('genome')}
                    className='text-sm text-muted-foreground hover:text-primary transition'
                  >
                    Genome AI
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => handleScroll('waitlist')}
                    className='text-sm text-muted-foreground hover:text-primary transition'
                  >
                    Lista de Espera
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className='font-bold text-white mb-4'>Legal</h4>
              <ul className='space-y-3'>
                <li>
                  <a
                    href='#'
                    className='text-sm text-muted-foreground hover:text-primary transition'
                  >
                    Sobre Nós
                  </a>
                </li>
                <li>
                  <a
                    href='#'
                    className='text-sm text-muted-foreground hover:text-primary transition'
                  >
                    Manifesto
                  </a>
                </li>
                <li>
                  <a
                    href='#'
                    className='text-sm text-muted-foreground hover:text-primary transition'
                  >
                    Termos de Uso
                  </a>
                </li>
                <li>
                  <a
                    href='#'
                    className='text-sm text-muted-foreground hover:text-primary transition'
                  >
                    Política de Privacidade
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className='font-bold text-white mb-4'>Contato</h4>
              <ul className='space-y-3'>
                <li className='flex items-start gap-2'>
                  <MapPin className='w-4 h-4 text-primary mt-0.5 shrink-0' />
                  <span className='text-sm text-muted-foreground leading-relaxed'>
                    Rua dos Estudantes, 123
                    <br />
                    São Paulo - SP, 01234-567
                  </span>
                </li>
                <li className='flex items-center gap-2'>
                  <Mail className='w-4 h-4 text-primary shrink-0' />
                  <a
                    href='mailto:contato@medxstudy.com'
                    className='text-sm text-muted-foreground hover:text-primary transition'
                  >
                    contato@medxstudy.com
                  </a>
                </li>
                <li className='flex items-center gap-2'>
                  <Phone className='w-4 h-4 text-primary shrink-0' />
                  <a
                    href='tel:+5511999999999'
                    className='text-sm text-muted-foreground hover:text-primary transition'
                  >
                    +55 (11) 99999-9999
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className='pt-8 border-t border-secondary/30'>
            <div className='flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground'>
              <div>© 2025 MedXStudy. Todos os direitos reservados.</div>
              <div className='flex items-center gap-2'>
                Desenvolvido por{' '}
                <a
                  href='https://epicora.com.br'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='font-semibold text-primary hover:text-primary/80 transition'
                >
                  Epicora
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

interface ProblemCardProps {
  icon: React.ReactNode;
  title: string;
  desc: string;
}

// Componentes Auxiliares
const ProblemCard = ({ icon, title, desc }: ProblemCardProps) => (
  <div className='group relative bg-linear-to-br from-card/50 to-card/30 backdrop-blur-sm p-8 rounded-2xl border border-secondary/30 hover:border-primary/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/10'>
    <div className='mb-6 bg-linear-to-br from-background/80 to-card w-16 h-16 rounded-xl flex items-center justify-center border border-secondary/20 group-hover:border-primary/30 group-hover:scale-110 transition-all duration-300'>
      {icon}
    </div>
    <h3 className='text-xl font-bold mb-4 text-white group-hover:text-primary transition-colors'>
      {title}
    </h3>
    <p className='text-muted-foreground leading-relaxed'>{desc}</p>
    <div className='absolute inset-0 rounded-2xl bg-linear-to-br from-primary/0 to-primary/0 group-hover:from-primary/5 group-hover:to-transparent transition-all duration-300 pointer-events-none' />
  </div>
);

export default MedXLanding;
