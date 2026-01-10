import {
  ArtificialIntelligence01Icon as Brain,
  Layers01Icon as Layers,
  Activity01Icon as Activity,
  Calendar03Icon as CalendarClock,
} from 'hugeicons-react';

interface ProblemCardProps {
  icon: React.ReactNode;
  title: string;
  desc: string;
}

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

export const ProblemSection = () => {
  return (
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
            desc='Cronogramas rígidos ignoram plantões, provas e cansaço real. Resultado: culpa, atraso e abandono do plano.'
          />
        </div>
      </div>
    </section>
  );
};
