import { Link } from 'react-router';
import { ArrowLeft01Icon as ArrowLeft } from 'hugeicons-react';
import medxLogo from '@/assets/images/medx-vertical-branca.png';

export const AboutPage = () => {
  return (
    <div className='dark min-h-screen bg-background text-foreground'>
      {/* Header */}
      <header className='border-b border-secondary/30 bg-card/50 backdrop-blur-sm sticky top-0 z-50'>
        <div className='max-w-4xl mx-auto px-6 py-4 flex items-center justify-between'>
          <Link
            to='/'
            className='flex items-center gap-2 text-muted-foreground hover:text-white transition'
          >
            <ArrowLeft className='w-5 h-5' />
            <span className='text-sm font-medium'>Voltar</span>
          </Link>
          <img src={medxLogo} alt='MedX Study' className='h-5 w-auto' />
        </div>
      </header>

      {/* Content */}
      <main className='max-w-4xl mx-auto px-6 py-16'>
        <div className='mb-12'>
          <h1 className='text-4xl md:text-5xl font-bold mb-4 text-white'>
            Sobre Nós
          </h1>
          <div className='h-1 w-20 bg-linear-to-r from-primary to-primary-lighter rounded-full' />
        </div>

        <div className='prose prose-invert prose-lg max-w-none'>
          <div className='bg-card/50 border border-secondary/30 rounded-2xl p-8 mb-8'>
            <p className='text-lg text-muted-foreground leading-relaxed mb-6'>
              O <strong className='text-white font-semibold'>MedXStudy</strong>{' '}
              é uma plataforma inteligente de estudos médicos que integra
              inteligência artificial, neurociência e sensibilidade humana para
              transformar a forma como estudantes e médicos aprendem, pensam e
              cuidam.
            </p>
          </div>

          <div className='space-y-6 text-muted-foreground leading-relaxed'>
            <p>
              Mais do que organizar conteúdos, o MedXStudy foi criado para{' '}
              <strong className='text-white'>
                humanizar a formação médica
              </strong>
              , respeitando os limites cognitivos, emocionais e temporais de
              quem estuda.
            </p>

            <p>
              Seu ecossistema combina tecnologia avançada com compreensão
              profunda do comportamento humano, oferecendo uma experiência de
              aprendizagem adaptativa, sustentável e ética.
            </p>

            <div className='bg-primary/10 border border-primary/20 rounded-xl p-6 my-8'>
              <p className='text-white font-semibold text-lg mb-2'>
                O MedXStudy não mede apenas desempenho.
              </p>
              <p className='text-muted-foreground'>
                Ele observa processos, protege o estudante da exaustão e promove
                evolução real — intelectual, emocional e profissional.
              </p>
            </div>
          </div>

          <div className='mt-12 pt-8 border-t border-secondary/30'>
            <p className='text-center text-lg font-bold text-transparent bg-clip-text bg-linear-to-r from-primary to-primary-lighter'>
              Study Different. Think Smart. Care Better.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className='border-t border-secondary/30 bg-card/50 mt-16'>
        <div className='max-w-4xl mx-auto px-6 py-8 text-center text-sm text-muted-foreground'>
          © 2025 MedXStudy. Todos os direitos reservados.
        </div>
      </footer>
    </div>
  );
};
