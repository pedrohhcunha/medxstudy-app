import {
  ArtificialIntelligence01Icon as Brain,
  Layers01Icon as Layers,
  Activity01Icon as Activity,
  Calendar03Icon as CalendarClock,
  TickDouble01Icon as CheckCircle2,
  ArrowRight01Icon as ArrowRight,
} from 'hugeicons-react';

export const EcosystemSection = () => {
  return (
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
                Organizar para aprender
              </h3>
              <p className='text-lg text-muted-foreground leading-relaxed'>
                Transforme informação solta em entendimento claro. Você cola
                slides, anotações ou insights. O sistema ajuda a estruturar o
                essencial e mostra o que ainda falta para compreender o tema.
              </p>
              <p className='text-muted-foreground'>
                Menos copiar. Mais entender.
              </p>
              <p className='text-muted-foreground'>
                Pronto para revisão ativa e flashcards.
              </p>
              <ul className='space-y-3'>
                <li className='flex items-center gap-3'>
                  <CheckCircle2 className='w-5 h-5 text-emerald-500 shrink-0' />
                  <span className='text-foreground'>
                    Editor simples e organizado
                  </span>
                </li>
                <li className='flex items-center gap-3'>
                  <CheckCircle2 className='w-5 h-5 text-emerald-500 shrink-0' />
                  <span className='text-foreground'>
                    Estruturação inteligente das anotações
                  </span>
                </li>
                <li className='flex items-center gap-3'>
                  <CheckCircle2 className='w-5 h-5 text-emerald-500 shrink-0' />
                  <span className='text-foreground'>
                    Flashcards gerados a partir do seu estudo
                  </span>
                </li>
              </ul>
            </div>
            <div className='bg-linear-to-br from-emerald-600/10 to-teal-600/10 backdrop-blur-sm border border-emerald-500/20 rounded-3xl p-8 relative overflow-hidden hover:border-emerald-500/40 transition-all duration-300 hover:scale-105 group'>
              <div className='absolute inset-0 bg-linear-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity' />
              <div className='relative space-y-6'>
                <div className='flex items-center justify-center'>
                  <div className='relative'>
                    <div className='absolute inset-0 bg-emerald-500/30 blur-xl rounded-full group-hover:blur-2xl transition-all' />
                    <Layers className='relative w-20 h-20 text-emerald-500 group-hover:scale-110 transition-transform duration-300' />
                  </div>
                </div>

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
                <div className='flex items-center justify-center'>
                  <div className='relative'>
                    <div className='absolute inset-0 bg-blue-500/30 blur-xl rounded-full group-hover:blur-2xl transition-all' />
                    <Brain className='relative w-20 h-20 text-blue-500 group-hover:scale-110 transition-transform duration-300' />
                  </div>
                </div>

                <div className='space-y-3'>
                  <div className='flex items-center gap-2 bg-background/50 rounded-lg p-2 border border-blue-500/10'>
                    <div className='w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0'>
                      <span className='text-xs font-bold text-blue-400'>1</span>
                    </div>
                    <span className='text-xs text-blue-300'>Causa</span>
                  </div>
                  <div className='flex items-center justify-center'>
                    <ArrowRight className='w-4 h-4 text-blue-500/50' />
                  </div>
                  <div className='flex items-center gap-2 bg-background/50 rounded-lg p-2 border border-blue-500/10'>
                    <div className='w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0'>
                      <span className='text-xs font-bold text-blue-400'>2</span>
                    </div>
                    <span className='text-xs text-blue-300'>Mecanismo</span>
                  </div>
                  <div className='flex items-center justify-center'>
                    <ArrowRight className='w-4 h-4 text-blue-500/50' />
                  </div>
                  <div className='flex items-center gap-2 bg-background/50 rounded-lg p-2 border border-blue-500/10'>
                    <div className='w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0'>
                      <span className='text-xs font-bold text-blue-400'>3</span>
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
                Entender para consolidar
              </h3>
              <p className='text-lg text-muted-foreground leading-relaxed'>
                Aqui você não decora. Você constrói raciocínio.
              </p>
              <p className='text-muted-foreground'>
                O Think te guia para conectar: causa → mecanismo → consequência
              </p>
              <p className='text-muted-foreground'>
                Você sai do "Li, então sei" para "Sei explicar o porquê."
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
                    Conversas guiadas para organizar o pensamento
                  </span>
                </li>
                <li className='flex items-center gap-3'>
                  <CheckCircle2 className='w-5 h-5 text-blue-500 shrink-0' />
                  <span className='text-foreground'>
                    Zero decoreba. Compreensão real.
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
                Testar para revelar a verdade
              </h3>
              <p className='text-lg text-muted-foreground leading-relaxed'>
                O Test não serve para dar nota. Serve para mostrar se o seu
                conhecimento é sólido ou frágil.
              </p>
              <p className='text-muted-foreground'>
                O sistema cruza seu resultado com como você estudou antes e
                identifica quando o acerto foi consistente ou apenas
                reconhecimento.
              </p>
              <p className='text-muted-foreground'>
                Aqui, não dá para se enganar.
              </p>
              <ul className='space-y-3'>
                <li className='flex items-center gap-3'>
                  <CheckCircle2 className='w-5 h-5 text-orange-500 shrink-0' />
                  <span className='text-foreground'>
                    Leitura inteligente do desempenho
                  </span>
                </li>
                <li className='flex items-center gap-3'>
                  <CheckCircle2 className='w-5 h-5 text-orange-500 shrink-0' />
                  <span className='text-foreground'>
                    Identificação de acertos frágeis
                  </span>
                </li>
                <li className='flex items-center gap-3'>
                  <CheckCircle2 className='w-5 h-5 text-orange-500 shrink-0' />
                  <span className='text-foreground'>
                    Mapeamento claro de lacunas reais
                  </span>
                </li>
              </ul>
            </div>
            <div className='bg-linear-to-br from-orange-500/10 to-red-500/10 backdrop-blur-sm border border-orange-500/20 rounded-3xl p-8 relative overflow-hidden hover:border-orange-500/40 transition-all duration-300 hover:scale-105 group'>
              <div className='absolute inset-0 bg-linear-to-br from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity' />
              <div className='relative space-y-6'>
                <div className='flex items-center justify-center'>
                  <div className='relative'>
                    <div className='absolute inset-0 bg-orange-500/30 blur-xl rounded-full group-hover:blur-2xl transition-all' />
                    <CheckCircle2 className='relative w-20 h-20 text-orange-500 group-hover:scale-110 transition-transform duration-300' />
                  </div>
                </div>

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
                <div className='flex items-center justify-center'>
                  <div className='relative'>
                    <div className='absolute inset-0 bg-pink-500/30 blur-xl rounded-full group-hover:blur-2xl transition-all' />
                    <Activity className='relative w-20 h-20 text-pink-500 group-hover:scale-110 transition-transform duration-300' />
                  </div>
                </div>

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
                Aplicar para fixar
              </h3>
              <p className='text-lg text-muted-foreground leading-relaxed'>
                O paciente não leu o livro.
              </p>
              <p className='text-muted-foreground'>
                No Sim, você treina com casos clínicos progressivos, do
                entendimento básico até a tomada de decisão prática.
              </p>
              <p className='text-muted-foreground'>
                Porque na Medicina, entender não basta, é preciso decidir.
              </p>
              <ul className='space-y-3'>
                <li className='flex items-center gap-3'>
                  <CheckCircle2 className='w-5 h-5 text-pink-500 shrink-0' />
                  <span className='text-foreground'>
                    Casos clínicos baseados na prática real
                  </span>
                </li>
                <li className='flex items-center gap-3'>
                  <CheckCircle2 className='w-5 h-5 text-pink-500 shrink-0' />
                  <span className='text-foreground'>
                    Dificuldade progressiva
                  </span>
                </li>
                <li className='flex items-center gap-3'>
                  <CheckCircle2 className='w-5 h-5 text-pink-500 shrink-0' />
                  <span className='text-foreground'>
                    Feedback claro sobre a conduta
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Module 5: FLOW */}
          <div className='grid lg:grid-cols-2 gap-12 items-center'>
            <div className='space-y-6'>
              <div className='inline-flex items-center gap-2 px-4 py-2 rounded-full bg-linear-to-r from-primary to-primary-lighter text-white text-sm font-bold'>
                <CalendarClock className='w-4 h-4' />
                Módulo FLOW
              </div>
              <h3 className='text-3xl md:text-4xl font-bold leading-tight'>
                O estudo se adapta à sua vida
              </h3>
              <p className='text-lg text-muted-foreground leading-relaxed'>
                O Flow não é uma fase cognitiva. É a camada que organiza tudo
                isso na sua rotina real.
              </p>
              <p className='text-muted-foreground'>
                Aulas, provas, plantões, dias ruins. O plano se ajusta ao tempo
                que você realmente tem.
              </p>
              <p className='text-muted-foreground font-semibold'>
                Sem culpa. Sem cronogramas irreais.
              </p>
              <ul className='space-y-3'>
                <li className='flex items-center gap-3'>
                  <CheckCircle2 className='w-5 h-5 text-primary shrink-0' />
                  <span className='text-foreground'>Agenda flexível</span>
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
                    Estudo sustentável ao longo do tempo
                  </span>
                </li>
              </ul>
            </div>
            <div className='bg-linear-to-br from-primary/10 to-primary-lighter/10 backdrop-blur-sm border border-primary/20 rounded-3xl p-8 relative overflow-hidden hover:border-primary/40 transition-all duration-300 hover:scale-105 group'>
              <div className='absolute inset-0 bg-linear-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity' />
              <div className='relative space-y-6'>
                <div className='flex items-center justify-center'>
                  <div className='relative'>
                    <div className='absolute inset-0 bg-primary/30 blur-xl rounded-full group-hover:blur-2xl transition-all' />
                    <CalendarClock className='relative w-20 h-20 text-primary group-hover:scale-110 transition-transform duration-300' />
                  </div>
                </div>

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
  );
};
