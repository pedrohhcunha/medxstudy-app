import {
  Dna01Icon as Dna,
  ArtificialIntelligence01Icon as Brain,
  Activity01Icon as Activity,
  FlashIcon as Zap,
  SparklesIcon as Sparkles,
} from 'hugeicons-react';

export const GenomeSection = () => {
  return (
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
                    simulação realizada — o GENOME coleta dados sobre como você
                    aprende.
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
                    O sistema não apenas registra acertos e erros — ele entende
                    o <strong className='text-white'>porquê</strong> por trás de
                    cada resposta.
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
  );
};
