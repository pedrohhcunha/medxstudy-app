import {
  ArrowRight01Icon as ArrowRight,
  SecurityCheckIcon as Shield,
  LockPasswordIcon as Lock,
  Mail01Icon as Mail,
} from 'hugeicons-react';

export const WaitlistSection = () => {
  return (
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
                Todos os dias você consome horas de conteúdo. Assiste aulas, faz
                resumos coloridos, grifa PDFs...
              </p>
            </div>

            <div>
              <h3 className='text-2xl md:text-3xl font-bold leading-tight mb-4'>
                Mas na prova, <span className='text-destructive'>trava.</span>
              </h3>
              <p className='text-lg text-muted-foreground leading-relaxed'>
                Porque você não aprendeu a{' '}
                <strong className='text-white'>pensar</strong>. Você decorou. E
                decorar não salva vidas.
              </p>
            </div>

            <div>
              <h3 className='text-2xl md:text-3xl font-bold leading-tight mb-4'>
                O problema não é <span className='text-primary'>você.</span>
              </h3>
              <p className='text-lg text-muted-foreground leading-relaxed'>
                É o sistema. Ninguém te ensinou a construir raciocínio clínico.
                Te encheram de informação e esperaram que você "desse um jeito".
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
  );
};
