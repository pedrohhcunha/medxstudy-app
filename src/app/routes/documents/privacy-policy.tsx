import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router';
import { ArrowLeft01Icon } from 'hugeicons-react';

export default function PrivacyPolicy() {
  const navigate = useNavigate();

  const handleGoBack = () => {
    navigate(-1);
  };

  return (
    <div className='min-h-screen relative overflow-hidden'>
      {/* Background animado */}
      <div className='fixed inset-0 -z-50 overflow-hidden'>
        <div className='absolute inset-0 bg-gradient-to-br from-background via-card to-background' />
        <div className='absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-float-slow' />
        <div className='absolute top-1/3 right-1/4 w-80 h-80 bg-secondary/15 rounded-full blur-[100px] animate-float-medium' />
        <div className='absolute bottom-1/4 left-1/3 w-72 h-72 bg-primary-lighter/15 rounded-full blur-[90px] animate-float-fast' />
      </div>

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
        .animate-float-slow { animation: float-slow 20s ease-in-out infinite; }
        .animate-float-medium { animation: float-medium 15s ease-in-out infinite; }
        .animate-float-fast { animation: float-fast 12s ease-in-out infinite; }
      `}</style>

      <div className='max-w-5xl mx-auto px-6 py-12 relative z-10'>
        <Button
          variant='secondary'
          onClick={handleGoBack}
          className='mb-8 bg-card/50 backdrop-blur-xl border-white/10 hover:bg-card/70'
          leftIcon={<ArrowLeft01Icon className='size-4' />}
        >
          Voltar
        </Button>

        <div className='bg-card/50 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12 shadow-[0_0_50px_rgba(27,100,211,0.1)]'>
          <div className='text-center mb-12'>
            <h1 className='text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-primary-lighter to-primary bg-clip-text text-transparent'>
              Política de Privacidade
            </h1>
            <div className='inline-block px-4 py-2 bg-primary/10 backdrop-blur-xl border border-primary/20 rounded-full'>
              <p className='text-sm text-muted-foreground'>
                Última atualização: 20 de novembro de 2025
              </p>
            </div>
          </div>

          <div className='max-w-none'>
            <div className='mb-12 p-6 bg-gradient-to-br from-primary/5 to-transparent rounded-2xl border border-primary/10'>
              <p className='text-base text-foreground/80 leading-relaxed'>
                O MedX, pessoa jurídica de direito privado, valoriza a
                privacidade e a proteção de dados pessoais de seus usuários.
                Esta Política de Privacidade tem como objetivo informar de forma
                clara e transparente como coletamos, utilizamos, armazenamos e
                protegemos as informações pessoais dos usuários de nossa
                plataforma.
              </p>
            </div>

            <section className='mb-10 group'>
              <div className='flex items-center gap-3 mb-4'>
                <div className='w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary-lighter flex items-center justify-center text-white font-bold text-sm shadow-lg'>
                  1
                </div>
                <h2 className='text-2xl font-bold text-foreground'>
                  Coleta de Informações
                </h2>
              </div>
              <div className='pl-11'>
                <p className='text-muted-foreground mb-4 text-base'>
                  Coletamos os seguintes dados:
                </p>
                <ul className='space-y-3 text-muted-foreground'>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>
                      Dados de cadastro (nome, e-mail, senha, informações
                      acadêmicas).
                    </span>
                  </li>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>
                      Dados educacionais (curso, semestre, estado, preferências
                      de estudo).
                    </span>
                  </li>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>
                      Dados de uso (interações com assistentes de IA, histórico
                      de conversas, mensagens).
                    </span>
                  </li>
                </ul>
              </div>
            </section>

            <section className='mb-10 group'>
              <div className='flex items-center gap-3 mb-4'>
                <div className='w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary-lighter flex items-center justify-center text-white font-bold text-sm shadow-lg'>
                  2
                </div>
                <h2 className='text-2xl font-bold text-foreground'>
                  Uso das Informações
                </h2>
              </div>
              <div className='pl-11'>
                <p className='text-muted-foreground mb-4 text-base'>
                  Os dados coletados são utilizados para:
                </p>
                <ul className='space-y-3 text-muted-foreground'>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>
                      Personalizar a experiência educacional e recomendações de
                      conteúdo.
                    </span>
                  </li>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>Melhorar o desempenho dos assistentes de IA.</span>
                  </li>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>Processar pagamentos de assinaturas.</span>
                  </li>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>
                      Melhorar a experiência do usuário e segurança da
                      plataforma.
                    </span>
                  </li>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>Cumprir obrigações legais.</span>
                  </li>
                </ul>
              </div>
            </section>

            <section className='mb-10 group'>
              <div className='flex items-center gap-3 mb-4'>
                <div className='w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary-lighter flex items-center justify-center text-white font-bold text-sm shadow-lg'>
                  3
                </div>
                <h2 className='text-2xl font-bold text-foreground'>
                  Compartilhamento de Informações
                </h2>
              </div>
              <div className='pl-11'>
                <ul className='space-y-3 text-muted-foreground'>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>
                      Não compartilhamos dados pessoais com terceiros, exceto
                      quando necessário para a execução dos serviços.
                    </span>
                  </li>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>
                      Não vendemos ou comercializamos dados pessoais a
                      terceiros.
                    </span>
                  </li>
                </ul>
              </div>
            </section>

            <section className='mb-10 group'>
              <div className='flex items-center gap-3 mb-4'>
                <div className='w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary-lighter flex items-center justify-center text-white font-bold text-sm shadow-lg'>
                  4
                </div>
                <h2 className='text-2xl font-bold text-foreground'>
                  Armazenamento e Segurança
                </h2>
              </div>
              <div className='pl-11'>
                <ul className='space-y-3 text-muted-foreground'>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>
                      Os dados são armazenados em servidores seguros com
                      criptografia e backups automáticos.
                    </span>
                  </li>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>Senhas são protegidas com hash seguro (bcrypt).</span>
                  </li>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>
                      Comunicação entre cliente e servidor utiliza SSL/TLS.
                    </span>
                  </li>
                </ul>
              </div>
            </section>

            <section className='mb-10 group'>
              <div className='flex items-center gap-3 mb-4'>
                <div className='w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary-lighter flex items-center justify-center text-white font-bold text-sm shadow-lg'>
                  5
                </div>
                <h2 className='text-2xl font-bold text-foreground'>
                  Direitos do Usuário
                </h2>
              </div>
              <div className='pl-11'>
                <p className='text-muted-foreground mb-4 text-base'>
                  O usuário pode, a qualquer momento:
                </p>
                <ul className='space-y-3 text-muted-foreground'>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>Solicitar a exclusão de seus dados pessoais.</span>
                  </li>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>
                      Solicitar a exportação de seus dados em formato
                      estruturado.
                    </span>
                  </li>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>
                      Corrigir ou atualizar informações de seu perfil.
                    </span>
                  </li>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>
                      Revogar o consentimento para uso de dados não
                      obrigatórios.
                    </span>
                  </li>
                </ul>
              </div>
            </section>

            <section className='mb-10 group'>
              <div className='flex items-center gap-3 mb-4'>
                <div className='w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary-lighter flex items-center justify-center text-white font-bold text-sm shadow-lg'>
                  6
                </div>
                <h2 className='text-2xl font-bold text-foreground'>
                  Retenção de Dados
                </h2>
              </div>
              <div className='pl-11'>
                <p className='text-muted-foreground leading-relaxed text-base'>
                  Os dados serão mantidos apenas pelo tempo necessário para
                  cumprir as finalidades previstas ou exigências legais.
                </p>
              </div>
            </section>

            <section className='mb-10 group'>
              <div className='flex items-center gap-3 mb-4'>
                <div className='w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary-lighter flex items-center justify-center text-white font-bold text-sm shadow-lg'>
                  7
                </div>
                <h2 className='text-2xl font-bold text-foreground'>
                  Cookies e Tecnologias de Rastreamento
                </h2>
              </div>
              <div className='pl-11'>
                <p className='text-muted-foreground mb-4 text-base'>
                  Podemos utilizar cookies para:
                </p>
                <ul className='space-y-3 text-muted-foreground'>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>Autenticação de sessão.</span>
                  </li>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>Análises de uso e métricas da plataforma.</span>
                  </li>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>Melhorar a experiência de navegação.</span>
                  </li>
                </ul>
              </div>
            </section>

            <section className='mb-10 group'>
              <div className='flex items-center gap-3 mb-4'>
                <div className='w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary-lighter flex items-center justify-center text-white font-bold text-sm shadow-lg'>
                  8
                </div>
                <h2 className='text-2xl font-bold text-foreground'>
                  Alterações na Política
                </h2>
              </div>
              <div className='pl-11'>
                <p className='text-muted-foreground leading-relaxed text-base'>
                  Podemos atualizar esta Política periodicamente. A versão
                  atualizada será sempre publicada dentro da plataforma.
                </p>
              </div>
            </section>

            <section className='mb-12 group'>
              <div className='flex items-center gap-3 mb-4'>
                <div className='w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary-lighter flex items-center justify-center text-white font-bold text-sm shadow-lg'>
                  9
                </div>
                <h2 className='text-2xl font-bold text-foreground'>Contato</h2>
              </div>
              <div className='pl-11'>
                <p className='text-muted-foreground leading-relaxed text-base'>
                  Para exercer seus direitos relacionados à privacidade:{' '}
                  <a
                    href='mailto:privacidade@medx.com.br'
                    className='text-primary hover:underline font-medium'
                  >
                    privacidade@medx.com.br
                  </a>
                </p>
              </div>
            </section>
          </div>

          <div className='text-center mt-12'>
            <Button
              variant='secondary'
              onClick={handleGoBack}
              className='bg-card/50 backdrop-blur-xl border-white/10 hover:bg-card/70 px-8'
            >
              Voltar
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
