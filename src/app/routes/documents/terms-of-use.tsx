import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router';
import { ArrowLeft01Icon } from 'hugeicons-react';

export default function TermsOfUse() {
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
              Termos de Uso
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
                Seja bem-vindo ao MedX. Estes Termos de Uso estabelecem as
                condições para utilização da plataforma MedX, disponível para
                estudantes e administradores.
              </p>
            </div>

            <section className='mb-10 group'>
              <div className='flex items-center gap-3 mb-4'>
                <div className='w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary-lighter flex items-center justify-center text-white font-bold text-sm shadow-lg'>
                  1
                </div>
                <h2 className='text-2xl font-bold text-foreground'>
                  Aceitação dos Termos
                </h2>
              </div>
              <div className='pl-11'>
                <p className='text-muted-foreground leading-relaxed text-base'>
                  Ao acessar e utilizar a plataforma MedX, você concorda com
                  estes Termos de Uso e com a Política de Privacidade. Caso não
                  concorde, deve interromper o uso imediatamente.
                </p>
              </div>
            </section>

            <section className='mb-10 group'>
              <div className='flex items-center gap-3 mb-4'>
                <div className='w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary-lighter flex items-center justify-center text-white font-bold text-sm shadow-lg'>
                  2
                </div>
                <h2 className='text-2xl font-bold text-foreground'>
                  Definições
                </h2>
              </div>
              <div className='pl-11'>
                <ul className='space-y-3 text-muted-foreground'>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>
                      <strong className='text-foreground'>Estudante</strong>:
                      pessoa física que utiliza a plataforma para acessar
                      conteúdo educacional e interagir com assistentes de IA.
                    </span>
                  </li>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>
                      <strong className='text-foreground'>Administrador</strong>
                      : responsável pela gestão da plataforma e moderação do
                      uso.
                    </span>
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
                  Cadastro e Conta
                </h2>
              </div>
              <div className='pl-11'>
                <ul className='space-y-3 text-muted-foreground'>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>
                      O usuário deve fornecer informações verdadeiras, completas
                      e atualizadas.
                    </span>
                  </li>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>
                      O uso de dados falsos, incompletos ou de terceiros sem
                      autorização pode resultar na suspensão ou exclusão da
                      conta.
                    </span>
                  </li>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>
                      O usuário é responsável por manter a confidencialidade de
                      sua senha e pelo uso de sua conta.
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
                  Uso da Plataforma
                </h2>
              </div>
              <div className='pl-11'>
                <p className='text-muted-foreground mb-4 text-base'>
                  O MedX oferece uma plataforma educacional com assistentes de
                  IA para auxiliar estudantes em seus estudos.
                </p>
                <p className='text-muted-foreground mb-3 font-medium'>
                  É proibido:
                </p>
                <ul className='space-y-3 text-muted-foreground'>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>
                      Usar a plataforma para fins ilegais, discriminatórios ou
                      abusivos.
                    </span>
                  </li>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>
                      Compartilhar informações confidenciais de terceiros sem
                      autorização.
                    </span>
                  </li>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>
                      Tentar acessar dados ou contas de outros usuários sem
                      permissão.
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
                  Assinaturas e Pagamentos
                </h2>
              </div>
              <div className='pl-11'>
                <ul className='space-y-3 text-muted-foreground'>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>
                      Alguns recursos da plataforma são oferecidos mediante
                      assinatura paga.
                    </span>
                  </li>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>
                      As condições de preço, cobrança e cancelamento serão
                      informadas no momento da contratação.
                    </span>
                  </li>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>
                      O não pagamento pode resultar na suspensão do acesso a
                      recursos premium.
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
                  Responsabilidades
                </h2>
              </div>
              <div className='pl-11'>
                <ul className='space-y-3 text-muted-foreground'>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>
                      O MedX não garante resultados específicos de aprendizado
                      ou desempenho acadêmico.
                    </span>
                  </li>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>
                      Cada usuário é responsável pelas informações que fornece e
                      pelas interações realizadas.
                    </span>
                  </li>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>
                      O MedX poderá suspender ou encerrar contas que violem
                      estes Termos.
                    </span>
                  </li>
                </ul>
              </div>
            </section>

            <section className='mb-10 group'>
              <div className='flex items-center gap-3 mb-4'>
                <div className='w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary-lighter flex items-center justify-center text-white font-bold text-sm shadow-lg'>
                  7
                </div>
                <h2 className='text-2xl font-bold text-foreground'>
                  Privacidade e Proteção de Dados
                </h2>
              </div>
              <div className='pl-11'>
                <ul className='space-y-3 text-muted-foreground'>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>
                      O tratamento de dados pessoais segue as disposições da Lei
                      Geral de Proteção de Dados (LGPD – Lei nº 13.709/2018).
                    </span>
                  </li>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>
                      O usuário pode solicitar a exclusão ou exportação de seus
                      dados pessoais a qualquer momento.
                    </span>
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
                  Alterações nos Termos
                </h2>
              </div>
              <div className='pl-11'>
                <p className='text-muted-foreground leading-relaxed text-base'>
                  O MedX poderá alterar estes Termos de Uso a qualquer momento,
                  mediante publicação na plataforma. O uso contínuo após a
                  alteração representa concordância com as novas condições.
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
                  Dúvidas podem ser enviadas para:{' '}
                  <a
                    href='mailto:suporte@medx.com.br'
                    className='text-primary hover:underline font-medium'
                  >
                    suporte@medx.com.br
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
