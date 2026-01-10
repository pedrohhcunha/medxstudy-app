import { Link } from 'react-router';
import { ArrowLeft01Icon as ArrowLeft } from 'hugeicons-react';
import medxLogo from '@/assets/images/medx-vertical-branca.png';

export const ManifestoPage = () => {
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
            Manifesto
          </h1>
          <div className='h-1 w-20 bg-linear-to-r from-primary to-primary-lighter rounded-full' />
        </div>

        <div className='prose prose-invert prose-lg max-w-none'>
          <div className='space-y-8 text-muted-foreground leading-relaxed text-lg'>
            <div className='bg-card/50 border border-secondary/30 rounded-2xl p-8'>
              <p className='text-xl text-white font-semibold mb-4'>
                Acreditamos que estudar medicina não deveria significar adoecer
                no processo.
              </p>
            </div>

            <div className='space-y-6'>
              <p>
                Acreditamos que{' '}
                <strong className='text-white'>
                  inteligência sem humanidade é incompleta
                </strong>
                .
                <br />E que{' '}
                <strong className='text-white'>
                  cuidar começa muito antes do primeiro paciente
                </strong>
                .
              </p>

              <p>
                O MedXStudy nasce da convicção de que{' '}
                <strong className='text-white'>
                  aprender é um ato biológico, emocional e humano
                </strong>{' '}
                — não uma corrida de resistência.
              </p>

              <div className='bg-primary/10 border-l-4 border-primary pl-6 py-4 rounded-r-xl'>
                <p className='text-white'>
                  Que errar faz parte do crescimento.
                  <br />
                  Que pensar exige tempo.
                  <br />E que constância vale mais do que exaustão.
                </p>
              </div>

              <p>
                Usamos tecnologia não para acelerar pessoas,
                <br />
                mas para <strong className='text-white'>protegê-las</strong>,
                <br />
                <strong className='text-white'>orientá-las</strong>
                <br />e ajudá-las a{' '}
                <strong className='text-white'>pensar melhor</strong>.
              </p>

              <div className='bg-card/50 border border-secondary/30 rounded-2xl p-8 space-y-4'>
                <p className='text-white font-semibold'>
                  Aqui, o estudo respeita o cérebro.
                </p>
                <p className='text-white font-semibold'>
                  O ritmo respeita a vida.
                </p>
                <p className='text-white font-semibold'>
                  E o futuro da medicina começa com médicos mais conscientes de
                  si.
                </p>
              </div>
            </div>

            <div className='mt-12 pt-8 border-t border-secondary/30 text-center space-y-2'>
              <p className='text-2xl font-bold text-transparent bg-clip-text bg-linear-to-r from-primary to-primary-lighter'>
                Study Different.
              </p>
              <p className='text-2xl font-bold text-transparent bg-clip-text bg-linear-to-r from-primary to-primary-lighter'>
                Think Smart.
              </p>
              <p className='text-2xl font-bold text-transparent bg-clip-text bg-linear-to-r from-primary to-primary-lighter'>
                Care Better.
              </p>
            </div>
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
