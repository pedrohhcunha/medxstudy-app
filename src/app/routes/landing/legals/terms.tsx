import { Link } from 'react-router';
import { ArrowLeft01Icon as ArrowLeft } from 'hugeicons-react';
import medxLogo from '@/assets/images/medx-vertical-branca.png';

export const TermsPage = () => {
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
            Termos de Uso
          </h1>
          <div className='h-1 w-20 bg-linear-to-r from-primary to-primary-lighter rounded-full mb-4' />
          <p className='text-sm text-muted-foreground italic'>
            Modelo provisório — sujeito a revisão jurídica
          </p>
        </div>

        <div className='prose prose-invert max-w-none space-y-8'>
          {/* Section 1 */}
          <section className='bg-card/50 border border-secondary/30 rounded-xl p-6'>
            <h2 className='text-2xl font-bold text-white mb-4'>
              1. Identificação do Fornecedor
            </h2>
            <div className='space-y-2 text-muted-foreground'>
              <p>
                <strong className='text-white'>CNPJ:</strong> 62.766.054/0001-10
              </p>
              <p>
                <strong className='text-white'>Razão social:</strong> MEDXIA
                SOLUCOES INTELIGENTES LTDA
              </p>
              <p>
                <strong className='text-white'>Endereço:</strong> Av. Fernando
                Machado, 54d. Chapecó - SC / 89802-110
              </p>
              <p>
                <strong className='text-white'>E-mail de contato:</strong>{' '}
                contato@medxstudy.com.br
              </p>
            </div>
          </section>

          {/* Section 2 */}
          <section>
            <h2 className='text-2xl font-bold text-white mb-4'>
              2. Aceitação e Atualizações
            </h2>
            <div className='space-y-3 text-muted-foreground'>
              <p>
                <strong className='text-white'>2.1.</strong> Ao acessar e/ou
                utilizar o MedXStudy ("Plataforma"), você concorda com estes
                Termos e com a Política de Privacidade.
              </p>
              <p>
                <strong className='text-white'>2.2.</strong> Estes Termos podem
                ser atualizados a qualquer tempo. Quando a alteração for
                relevante, a Plataforma poderá exibir aviso e/ou solicitar nova
                ciência.
              </p>
            </div>
          </section>

          {/* Section 3 */}
          <section>
            <h2 className='text-2xl font-bold text-white mb-4'>
              3. Elegibilidade e Conta
            </h2>
            <div className='space-y-3 text-muted-foreground'>
              <p>
                <strong className='text-white'>3.1.</strong> A Plataforma não
                tem menores como público-alvo. Ao utilizá-la, você declara
                possuir capacidade civil para aceitar estes Termos.
              </p>
              <p>
                <strong className='text-white'>3.2.</strong> Você é responsável
                por manter a confidencialidade de suas credenciais e por toda
                atividade realizada em sua conta.
              </p>
            </div>
          </section>

          {/* Section 4 */}
          <section>
            <h2 className='text-2xl font-bold text-white mb-4'>
              4. Objeto e Natureza do Serviço
            </h2>
            <div className='space-y-3 text-muted-foreground'>
              <p>
                <strong className='text-white'>4.1.</strong> A Plataforma
                oferece recursos digitais de apoio ao estudo (ex.: organização
                de rotina, exercícios, simulações e ferramentas de
                aprendizagem).
              </p>
              <p>
                <strong className='text-white'>4.2.</strong> A Plataforma possui
                caráter educacional e informativo e não substitui orientação
                médica, psicológica/psiquiátrica, supervisão acadêmica formal,
                protocolos institucionais, nem atendimento de
                urgência/emergência.
              </p>
              <p>
                <strong className='text-white'>4.3.</strong> O usuário permanece
                responsável por decisões acadêmicas e profissionais.
              </p>
            </div>
          </section>

          {/* Section 5 */}
          <section>
            <h2 className='text-2xl font-bold text-white mb-4'>
              5. Uso Adequado e Condutas Proibidas
            </h2>
            <div className='space-y-3 text-muted-foreground'>
              <p>
                <strong className='text-white'>5.1.</strong> Você concorda em
                usar a Plataforma de forma lícita, ética e compatível com sua
                finalidade.
              </p>
              <p>
                <strong className='text-white'>5.2.</strong> É proibido:
              </p>
              <ul className='list-disc list-inside space-y-2 ml-4'>
                <li>
                  tentar acessar áreas restritas, burlar segurança, realizar
                  engenharia reversa ou exploração de falhas;
                </li>
                <li>
                  usar automações indevidas (bots, scraping) que comprometam a
                  Plataforma;
                </li>
                <li>
                  inserir dados pessoais de terceiros sem base
                  legal/consentimento válido;
                </li>
                <li>
                  inserir dados de pacientes identificáveis (ex.: nome, CPF,
                  telefone, imagens com identificação). Recomenda-se
                  anonimização.
                </li>
              </ul>
            </div>
          </section>

          {/* Section 6 */}
          <section>
            <h2 className='text-2xl font-bold text-white mb-4'>
              6. Conteúdo do Usuário
            </h2>
            <div className='space-y-3 text-muted-foreground'>
              <p>
                <strong className='text-white'>6.1.</strong> Você é responsável
                pelo conteúdo que insere (textos, respostas, uploads),
                garantindo que possui direitos e permissões necessários.
              </p>
              <p>
                <strong className='text-white'>6.2.</strong> A Plataforma pode
                moderar/remover conteúdo que viole estes Termos ou a lei.
              </p>
            </div>
          </section>

          {/* Section 7 */}
          <section>
            <h2 className='text-2xl font-bold text-white mb-4'>
              7. Propriedade Intelectual
            </h2>
            <div className='space-y-3 text-muted-foreground'>
              <p>
                <strong className='text-white'>7.1.</strong> A Plataforma,
                marca, layout, textos institucionais, fluxos e funcionalidades
                são protegidos por propriedade intelectual.
              </p>
              <p>
                <strong className='text-white'>7.2.</strong> É vedada
                reprodução, distribuição ou exploração comercial sem
                autorização.
              </p>
            </div>
          </section>

          {/* Section 8 */}
          <section>
            <h2 className='text-2xl font-bold text-white mb-4'>
              8. Disponibilidade e Manutenção
            </h2>
            <div className='space-y-3 text-muted-foreground'>
              <p>
                <strong className='text-white'>8.1.</strong> A Plataforma pode
                passar por manutenções, atualizações e mudanças de
                funcionalidades.
              </p>
              <p>
                <strong className='text-white'>8.2.</strong> Não há garantia de
                disponibilidade ininterrupta.
              </p>
            </div>
          </section>

          {/* Section 9 */}
          <section className='bg-primary/5 border border-primary/20 rounded-xl p-6'>
            <h2 className='text-2xl font-bold text-white mb-4'>
              9. Política Provisória de Planos, Cancelamento e Reembolso
            </h2>
            <p className='text-sm text-muted-foreground italic mb-4'>
              Provisória — para substituir por versão final depois
            </p>

            <div className='space-y-4'>
              <div>
                <h3 className='text-lg font-semibold text-white mb-2'>
                  9.1. Planos e Cobrança
                </h3>
                <ul className='list-disc list-inside space-y-2 text-muted-foreground ml-4'>
                  <li>
                    A Plataforma poderá oferecer planos gratuitos e/ou pagos,
                    com benefícios, limites e valores descritos na página de
                    assinatura no momento da contratação.
                  </li>
                  <li>
                    Quando houver plano pago, a cobrança poderá ocorrer em
                    modalidade recorrente (mensal/anual) ou pré-paga, conforme
                    indicado no ato da compra.
                  </li>
                  <li>
                    Impostos e eventuais tarifas de meios de pagamento poderão
                    ser aplicados conforme o provedor de pagamento e legislação.
                  </li>
                </ul>
              </div>

              <div>
                <h3 className='text-lg font-semibold text-white mb-2'>
                  9.2. Renovação
                </h3>
                <ul className='list-disc list-inside space-y-2 text-muted-foreground ml-4'>
                  <li>
                    Em assinaturas recorrentes, a renovação ocorrerá
                    automaticamente ao final de cada ciclo (mensal/anual), salvo
                    cancelamento prévio pelo usuário.
                  </li>
                  <li>
                    A data de renovação e o valor aplicável serão exibidos no
                    momento da contratação e/ou na área de conta.
                  </li>
                </ul>
              </div>

              <div>
                <h3 className='text-lg font-semibold text-white mb-2'>
                  9.3. Cancelamento
                </h3>
                <ul className='list-disc list-inside space-y-2 text-muted-foreground ml-4'>
                  <li>
                    O usuário poderá cancelar a assinatura a qualquer momento na
                    área de conta (ou pelo canal de suporte, quando aplicável).
                  </li>
                  <li>
                    Após o cancelamento, o acesso aos recursos pagos permanecerá
                    ativo até o fim do período já pago, salvo indicação
                    diferente no fluxo de compra.
                  </li>
                  <li>
                    O cancelamento impede novas cobranças, mas não anula
                    cobranças já realizadas dentro do ciclo vigente.
                  </li>
                </ul>
              </div>

              <div>
                <h3 className='text-lg font-semibold text-white mb-2'>
                  9.4. Reembolso
                </h3>
                <ul className='list-disc list-inside space-y-2 text-muted-foreground ml-4'>
                  <li>
                    Como regra provisória, reembolsos poderão ser avaliados caso
                    a caso, conforme: indisponibilidade relevante do serviço;
                    cobrança indevida/duplicada; falhas técnicas comprovadas que
                    impeçam o uso do recurso pago.
                  </li>
                  <li>
                    Mudança de ideia após uso substancial do serviço pode não
                    gerar reembolso (critérios e exceções serão formalizados em
                    versão final).
                  </li>
                  <li>
                    Prazo de solicitação (provisório): até 7 dias corridos após
                    a cobrança, quando aplicável e conforme o caso concreto.
                  </li>
                  <li>
                    Em compras via terceiros (ex.: loja de aplicativos), o
                    reembolso poderá seguir as regras do próprio provedor.
                  </li>
                </ul>
              </div>

              <div>
                <h3 className='text-lg font-semibold text-white mb-2'>
                  9.5. Alteração de Planos e Preços
                </h3>
                <ul className='list-disc list-inside space-y-2 text-muted-foreground ml-4'>
                  <li>
                    Planos e preços podem ser alterados. Mudanças relevantes
                    serão comunicadas com antecedência razoável, quando
                    aplicável.
                  </li>
                  <li>
                    Para assinaturas ativas, pode haver manutenção temporária de
                    condições ("grandfathering") ou aplicação do novo preço no
                    próximo ciclo — a regra final será definida.
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Sections 10-13 */}
          <section>
            <h2 className='text-2xl font-bold text-white mb-4'>
              10. Limitações de Responsabilidade
            </h2>
            <div className='space-y-3 text-muted-foreground'>
              <p>
                <strong className='text-white'>10.1.</strong> Na extensão máxima
                permitida por lei, a Plataforma não se responsabiliza por
                decisões clínicas reais tomadas com base em conteúdo
                educacional, nem por danos indiretos decorrentes de uso
                inadequado.
              </p>
              <p>
                <strong className='text-white'>10.2.</strong> Nada nestes Termos
                exclui responsabilidades que não possam ser afastadas pela
                legislação.
              </p>
            </div>
          </section>

          <section>
            <h2 className='text-2xl font-bold text-white mb-4'>
              11. Suspensão e Encerramento
            </h2>
            <div className='space-y-3 text-muted-foreground'>
              <p>
                <strong className='text-white'>11.1.</strong> A Plataforma
                poderá suspender/encerrar acesso em caso de violação destes
                Termos, risco à segurança, fraude ou exigência legal.
              </p>
              <p>
                <strong className='text-white'>11.2.</strong> O usuário pode
                solicitar encerramento da conta conforme regras operacionais.
              </p>
            </div>
          </section>

          <section>
            <h2 className='text-2xl font-bold text-white mb-4'>
              12. Privacidade e Proteção de Dados
            </h2>
            <div className='space-y-3 text-muted-foreground'>
              <p>
                <strong className='text-white'>12.1.</strong> O tratamento de
                dados pessoais segue a{' '}
                <Link
                  to='/privacy'
                  className='text-primary hover:text-primary-lighter transition underline'
                >
                  Política de Privacidade
                </Link>
                .
              </p>
            </div>
          </section>

          <section>
            <h2 className='text-2xl font-bold text-white mb-4'>
              13. Lei Aplicável e Foro
            </h2>
            <div className='space-y-3 text-muted-foreground'>
              <p>
                <strong className='text-white'>Lei aplicável:</strong> Brasil
              </p>
            </div>
          </section>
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
