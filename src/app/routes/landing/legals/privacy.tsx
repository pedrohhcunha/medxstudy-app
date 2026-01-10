import { Link } from 'react-router';
import { ArrowLeft01Icon as ArrowLeft } from 'hugeicons-react';
import medxLogo from '@/assets/images/medx-vertical-branca.png';

export const PrivacyPage = () => {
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
            Política de Privacidade
          </h1>
          <div className='h-1 w-20 bg-linear-to-r from-primary to-primary-lighter rounded-full mb-4' />
          <p className='text-sm text-muted-foreground italic'>
            Modelo provisório — sujeito a revisão jurídica | LGPD
          </p>
        </div>

        <div className='prose prose-invert max-w-none space-y-8'>
          {/* Section 1 */}
          <section className='bg-card/50 border border-secondary/30 rounded-xl p-6'>
            <h2 className='text-2xl font-bold text-white mb-4'>
              1. Quem Somos
            </h2>
            <div className='space-y-2 text-muted-foreground'>
              <p>
                <strong className='text-white'>Controlador:</strong> MedXIA
                Soluções Inteligentes LTDA
              </p>
              <p>
                <strong className='text-white'>CNPJ:</strong> 62.766.054/0001-10
              </p>
              <p>
                <strong className='text-white'>Contato do controlador:</strong>{' '}
                contato@medxstudy.com.br
              </p>
            </div>
          </section>

          {/* Section 2 */}
          <section>
            <h2 className='text-2xl font-bold text-white mb-4'>
              2. Público-Alvo
            </h2>
            <div className='text-muted-foreground'>
              <p>
                A Plataforma não tem menores como público-alvo. Ao utilizar a
                Plataforma, você declara possuir capacidade civil para tanto.
              </p>
            </div>
          </section>

          {/* Section 3 */}
          <section>
            <h2 className='text-2xl font-bold text-white mb-4'>
              3. Quais Dados Podemos Tratar
            </h2>
            <div className='space-y-3 text-muted-foreground'>
              <div>
                <p className='font-semibold text-white mb-1'>
                  Dados cadastrais:
                </p>
                <p>
                  nome, e-mail, senha (hash), e outros campos que você
                  preencher.
                </p>
              </div>
              <div>
                <p className='font-semibold text-white mb-1'>
                  Dados de uso e dispositivo:
                </p>
                <p>
                  IP, logs, identificadores, navegador, datas/horários e eventos
                  de uso.
                </p>
              </div>
              <div>
                <p className='font-semibold text-white mb-1'>
                  Conteúdo inserido:
                </p>
                <p>textos, notas, respostas e interações.</p>
              </div>
              <div>
                <p className='font-semibold text-white mb-1'>
                  Dados de pagamento:
                </p>
                <p>
                  em geral tratados por processadores; podemos receber status de
                  pagamento e identificadores de transação.
                </p>
              </div>
            </div>
          </section>

          {/* Section 4 */}
          <section>
            <h2 className='text-2xl font-bold text-white mb-4'>
              4. Finalidades de Uso
            </h2>
            <ul className='list-disc list-inside space-y-2 text-muted-foreground ml-4'>
              <li>
                operar a Plataforma (autenticação, acesso e funcionalidades);
              </li>
              <li>personalizar a experiência e recomendações educacionais;</li>
              <li>melhorar segurança, estabilidade e desempenho;</li>
              <li>atender solicitações de suporte;</li>
              <li>cumprir obrigações legais/regulatórias.</li>
            </ul>
          </section>

          {/* Section 5 */}
          <section>
            <h2 className='text-2xl font-bold text-white mb-4'>
              5. Bases Legais (LGPD)
            </h2>
            <div className='text-muted-foreground'>
              <p className='mb-3'>Podemos tratar dados com base em:</p>
              <ul className='list-disc list-inside space-y-2 ml-4'>
                <li>
                  <strong className='text-white'>execução de contrato</strong>{' '}
                  (para fornecer o serviço);
                </li>
                <li>
                  <strong className='text-white'>legítimo interesse</strong>{' '}
                  (segurança, prevenção a fraude, melhoria do serviço), quando
                  aplicável;
                </li>
                <li>
                  <strong className='text-white'>
                    cumprimento de obrigação legal/regulatória;
                  </strong>
                </li>
                <li>
                  <strong className='text-white'>consentimento</strong>, quando
                  exigido (ex.: comunicações específicas/cookies não
                  essenciais).
                </li>
              </ul>
            </div>
          </section>

          {/* Section 6 */}
          <section className='bg-primary/5 border border-primary/20 rounded-xl p-6'>
            <h2 className='text-2xl font-bold text-white mb-4'>
              6. IA, Recomendações e Decisões Automatizadas
            </h2>
            <div className='text-muted-foreground'>
              <p>
                Podemos utilizar processamento automatizado para personalização
                e recomendações educacionais. Isso não constitui diagnóstico
                médico ou psicológico. Quando aplicável, medidas de segurança e
                governança poderão ser usadas para prevenir abusos e riscos.
              </p>
            </div>
          </section>

          {/* Section 7 */}
          <section>
            <h2 className='text-2xl font-bold text-white mb-4'>
              7. Compartilhamento de Dados
            </h2>
            <div className='space-y-3 text-muted-foreground'>
              <p>Podemos compartilhar dados com:</p>
              <ul className='list-disc list-inside space-y-2 ml-4'>
                <li>
                  <strong className='text-white'>fornecedores</strong>{' '}
                  (hospedagem, suporte, analytics, e-mail, pagamentos) sob
                  obrigações de confidencialidade e segurança;
                </li>
                <li>
                  <strong className='text-white'>autoridades</strong>, quando
                  houver obrigação legal/ordem válida.
                </li>
              </ul>
              <p className='font-semibold text-white mt-4'>
                Não vendemos dados pessoais.
              </p>
            </div>
          </section>

          {/* Section 8 */}
          <section>
            <h2 className='text-2xl font-bold text-white mb-4'>
              8. Transferência Internacional
            </h2>
            <div className='text-muted-foreground'>
              <p>
                Se houver uso de provedores com infraestrutura fora do Brasil,
                poderá ocorrer transferência internacional com salvaguardas
                contratuais e medidas adequadas, conforme aplicável.
              </p>
            </div>
          </section>

          {/* Section 9 */}
          <section>
            <h2 className='text-2xl font-bold text-white mb-4'>9. Cookies</h2>
            <div className='text-muted-foreground'>
              <p>
                Podemos usar cookies essenciais e, quando aplicável, cookies não
                essenciais sujeitos a consentimento.
              </p>
            </div>
          </section>

          {/* Section 10 */}
          <section>
            <h2 className='text-2xl font-bold text-white mb-4'>
              10. Retenção e Exclusão
            </h2>
            <div className='text-muted-foreground'>
              <p>
                Mantemos dados pelo tempo necessário às finalidades e obrigações
                legais. Critérios e prazos específicos serão definidos conforme
                a finalidade do tratamento.
              </p>
            </div>
          </section>

          {/* Section 11 */}
          <section>
            <h2 className='text-2xl font-bold text-white mb-4'>
              11. Segurança
            </h2>
            <div className='text-muted-foreground'>
              <p>
                Adotamos medidas técnicas e organizacionais razoáveis para
                proteger dados contra acessos indevidos, perdas e usos não
                autorizados.
              </p>
            </div>
          </section>

          {/* Section 12 */}
          <section className='bg-card/50 border border-secondary/30 rounded-xl p-6'>
            <h2 className='text-2xl font-bold text-white mb-4'>
              12. Direitos do Titular
            </h2>
            <div className='space-y-3 text-muted-foreground'>
              <p>Você pode solicitar:</p>
              <ul className='list-disc list-inside space-y-2 ml-4'>
                <li>confirmação</li>
                <li>acesso</li>
                <li>correção</li>
                <li>anonimização/bloqueio/eliminação</li>
                <li>portabilidade (quando aplicável)</li>
                <li>informação sobre compartilhamento</li>
                <li>oposição</li>
                <li>revogação de consentimento (quando aplicável)</li>
              </ul>
              <p className='mt-4'>
                <strong className='text-white'>Canal:</strong>{' '}
                <a
                  href='mailto:contato@medxstudy.com.br'
                  className='text-primary hover:text-primary-lighter transition underline'
                >
                  contato@medxstudy.com.br
                </a>
              </p>
            </div>
          </section>

          {/* Section 13 */}
          <section>
            <h2 className='text-2xl font-bold text-white mb-4'>
              13. Alterações
            </h2>
            <div className='text-muted-foreground'>
              <p>
                Esta Política pode ser atualizada. Mudanças relevantes poderão
                ser comunicadas por meios razoáveis.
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
