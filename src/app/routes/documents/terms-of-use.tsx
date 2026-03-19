export default function TermsOfUse() {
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
        <div className='bg-card/50 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12 shadow-[0_0_50px_rgba(27,100,211,0.1)]'>
          <div className='text-center mb-12'>
            <h1 className='text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-primary-lighter to-primary bg-clip-text text-transparent'>
              Termos de Uso
            </h1>
            <div className='inline-block px-4 py-2 bg-primary/10 backdrop-blur-xl border border-primary/20 rounded-full'>
              <p className='text-sm text-muted-foreground'>
                Vigência a partir de 26 de fevereiro de 2026
              </p>
            </div>
          </div>

          <div className='max-w-none'>
            <div className='mb-12 p-6 bg-gradient-to-br from-primary/5 to-transparent rounded-2xl border border-primary/10'>
              <p className='text-base text-foreground/80 leading-relaxed'>
                Bem-vindo(a) ao MedxStudy! Estes Termos de Uso ("Termos") regem
                o acesso e a utilização da plataforma MedxStudy, incluindo o
                aplicativo móvel, website e quaisquer serviços relacionados
                (coletivamente, a "Plataforma"), oferecidos por MedxIA Soluções
                Inteligentes LTDA, inscrita no CNPJ sob o nº 62.766.054/0001-10,
                com sede em R MARCOLINA DA SILVA D, 47E, SAIC, CHAPECÓ-SC
                ("MedxStudy", "nós" ou "nosso").
                <br />
              </p>

              <p className='text-base text-foreground/80 leading-relaxed'>
                <br />
                Ao acessar ou utilizar a Plataforma, você concorda em cumprir e
                estar vinculado(a) a estes Termos, à nossa Política de
                Privacidade e à nossa Política de Cookies que são partes
                integrantes e indissociáveis destes Termos. Caso não concorde
                com qualquer disposição, você não deve utilizar a Plataforma.
              </p>
            </div>

            <section className='mb-10 group'>
              <div className='flex items-center gap-3 mb-4'>
                <div className='w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary-lighter flex items-center justify-center text-white font-bold text-sm shadow-lg'>
                  1
                </div>
                <h2 className='text-2xl font-bold text-foreground'>
                  Definições
                </h2>
              </div>
              <div className='pl-11'>
                <p className='text-muted-foreground mb-3'>
                  Para fins destes Termos, os seguintes termos terão os
                  significados abaixo: <br />
                </p>
                <ul className='space-y-3 text-muted-foreground'>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>
                      <strong className='text-foreground'>Plataforma: </strong>
                      Refere-se ao aplicativo MedxStudy, website e todos os
                      serviços, funcionalidades e conteúdos oferecidos por nós.
                    </span>
                  </li>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>
                      <strong className='text-foreground'>Usuário: </strong>
                      Qualquer pessoa física, maior de 18 (dezoito) anos, que
                      acessa ou utiliza a Plataforma.
                    </span>
                  </li>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>
                      <strong className='text-foreground'>Conta: </strong>O
                      perfil individual criado pelo Usuário na Plataforma para
                      acessar os serviços.
                    </span>
                  </li>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>
                      <strong className='text-foreground'>
                        Dados Pessoais:{' '}
                      </strong>
                      Informações relacionadas a pessoa natural identificada ou
                      identificável.
                    </span>
                  </li>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>
                      <strong className='text-foreground'>
                        Dados Educacionais:{' '}
                      </strong>
                      Dados de desempenho, progresso, interações e resultados do
                      Usuário na Plataforma, utilizados para personalizar o
                      aprendizado.
                    </span>
                  </li>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>
                      <strong className='text-foreground'>
                        IA/Conteúdo Gerado:{' '}
                      </strong>
                      Conteúdo, respostas, sugestões ou análises produzidos por
                      sistemas de Inteligência Artificial integrados à
                      Plataforma.
                    </span>
                  </li>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>
                      <strong className='text-foreground'>Assinatura: </strong>O
                      plano de acesso pago aos recursos e funcionalidades da
                      Plataforma.
                    </span>
                  </li>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>
                      <strong className='text-foreground'>Beta: </strong>
                      Período de testes e desenvolvimento contínuo da
                      Plataforma, durante o qual funcionalidades podem ser
                      alteradas, adicionadas ou removidas.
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
                  Objeto da Plataforma
                </h2>
              </div>
              <div className='pl-11'>
                <p className='text-muted-foreground mb-3'>
                  2.1. O MedxStudy é uma plataforma educacional desenvolvida
                  para estudantes de Medicina, com o objetivo de auxiliar no
                  processo de aprendizado, raciocínio clínico, organização
                  cognitiva e gestão de tempo. A Plataforma utiliza Inteligência
                  Artificial para personalizar a experiência de estudo, oferecer
                  simulações e acompanhar o progresso do Usuário.
                </p>
                <p className='text-muted-foreground mb-3'>
                  2.2. A Plataforma oferece ferramentas para: <br />
                </p>
                <ul className='space-y-3 text-muted-foreground'>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>Construção de raciocínio clínico.</span>
                  </li>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>Treino de habilidades cognitivas.</span>
                  </li>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>Simulações de casos (para fins educacionais).</span>
                  </li>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>
                      Geração de artefatos de estudo (flashcards, notas).
                    </span>
                  </li>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>Acompanhamento de desempenho e progresso.</span>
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
                  Natureza Educacional e Limitações
                </h2>
              </div>
              <div className='pl-11'>
                <p className='text-muted-foreground mb-3'>
                  3.1. O MedxStudy é uma ferramenta exclusivamente educacional.
                  Ele NÃO constitui, substitui ou se destina a ser: <br />
                </p>
                <ul className='space-y-3 text-muted-foreground'>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>
                      Serviço de saúde, atendimento médico, telemedicina ou
                      consulta clínica.
                    </span>
                  </li>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>
                      Diagnóstico, tratamento, prescrição ou qualquer forma de
                      orientação médica profissional.
                    </span>
                  </li>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>
                      Substituto para o julgamento clínico de um profissional de
                      saúde qualificado.
                    </span>
                  </li>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>
                      Fonte de informação para aplicação direta em casos
                      clínicos reais sem supervisão ou validação profissional.
                    </span>
                  </li>
                </ul>
                <p className='text-muted-foreground mb-3'>
                  <br />
                  3.2. O Conteúdo Gerado por IA e todas as informações
                  apresentadas na Plataforma são para fins de estudo e
                  raciocínio. A IA pode cometer erros e gerar informações que,
                  embora plausíveis, podem não ser precisas ou completas. O
                  Usuário é o único responsável por verificar e validar qualquer
                  informação obtida na Plataforma antes de considerá-la ou
                  aplicá-la em qualquer contexto.
                </p>
                <p className='text-muted-foreground mb-3'>
                  3.3. O Usuário reconhece e concorda que não deve utilizar a
                  Plataforma para tomar decisões sobre pacientes reais, para
                  fins de diagnóstico, tratamento ou qualquer outra conduta
                  médica. Em situações de urgência ou emergência médica, o
                  Usuário deve procurar imediatamente um serviço de saúde
                  qualificado.
                </p>
                <p className='text-muted-foreground mb-3'>
                  3.4. O MedxStudy não coleta nem trata Dados Pessoais Sensíveis
                  relacionados à saúde do Usuário ou de terceiros. O Usuário se
                  compromete a NÃO inserir dados de pacientes reais ou quaisquer
                  dados sensíveis de terceiros na Plataforma. A inserção de tais
                  dados constitui violação destes Termos e poderá resultar na
                  suspensão ou encerramento da Conta, além de ser tratada como
                  um incidente de segurança.
                </p>
                <p className='text-muted-foreground mb-3'>
                  3.5. O uso da Plataforma deve estar em conformidade com os
                  princípios éticos da profissão médica, conforme o Código de
                  Ética Médica e demais regulamentações aplicáveis, sempre
                  respeitando os limites da atuação educacional e não clínica da
                  Plataforma.
                </p>
              </div>
            </section>

            <section className='mb-10 group'>
              <div className='flex items-center gap-3 mb-4'>
                <div className='w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary-lighter flex items-center justify-center text-white font-bold text-sm shadow-lg'>
                  4
                </div>
                <h2 className='text-2xl font-bold text-foreground'>
                  Cadastro e Conta do Usuário
                </h2>
              </div>
              <div className='pl-11'>
                <p className='text-muted-foreground mb-3'>
                  4.1. Para utilizar a Plataforma, o Usuário deve criar uma
                  Conta fornecendo informações precisas, completas e
                  atualizadas, como nome, e-mail, faculdade e período. O Usuário
                  declara ser maior de 18 (dezoito) anos e ter capacidade legal
                  para celebrar estes Termos.
                </p>
                <p className='text-muted-foreground mb-3'>
                  4.2. A Conta é pessoal e intransferível. O Usuário é o único
                  responsável pela segurança de sua senha e por todas as
                  atividades realizadas em sua Conta. É proibido o
                  compartilhamento de credenciais de acesso com terceiros.
                </p>
                <p className='text-muted-foreground mb-3'>
                  4.3. Em caso de suspeita de acesso não autorizado ou uso
                  indevido da Conta, o Usuário deve nos notificar imediatamente
                  através do contato@medxstudy.com.br.
                </p>
                <p className='text-muted-foreground mb-3'>
                  4.4. O MedxStudy poderá implementar medidas de segurança para
                  detectar e prevenir o compartilhamento de contas ou atividades
                  fraudulentas, incluindo, mas não se limitando a, monitoramento
                  de padrões de acesso e uso simultâneo. A violação desta
                  cláusula poderá resultar em suspensão temporária ou
                  encerramento definitivo da Conta, sem direito a reembolso.
                </p>
              </div>
            </section>

            <section className='mb-10 group'>
              <div className='flex items-center gap-3 mb-4'>
                <div className='w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary-lighter flex items-center justify-center text-white font-bold text-sm shadow-lg'>
                  5
                </div>
                <h2 className='text-2xl font-bold text-foreground'>
                  Assinatura, Pagamento e Cancelamento
                </h2>
              </div>
              <div className='pl-11'>
                <p className='text-muted-foreground mb-3'>
                  5.1. A Plataforma pode oferecer diferentes planos de
                  Assinatura com acesso a funcionalidades e conteúdos
                  específicos. Os detalhes dos planos, preços e condições de
                  pagamento estarão disponíveis na Plataforma.
                </p>
                <p className='text-muted-foreground mb-3'>
                  5.2. Os pagamentos são processados por meio de um provedor de
                  serviços de pagamento terceiro (Stripe). O MedxStudy não
                  armazena dados completos de cartão de crédito do Usuário. Ao
                  realizar uma Assinatura, o Usuário concorda com os termos e
                  condições do provedor de pagamento.
                </p>
                <p className='text-muted-foreground mb-3'>
                  5.3. As Assinaturas são geralmente renovadas automaticamente,
                  a menos que o Usuário cancele a renovação antes do final do
                  período de cobrança.
                </p>
                <p className='text-muted-foreground mb-3'>
                  5.4. Direito de Arrependimento (CDC): O Usuário poderá exercer
                  o direito de arrependimento da Assinatura no prazo de 7 (sete)
                  dias a contar da data da contratação, conforme o Código de
                  Defesa do Consumidor. Para exercer este direito, o Usuário
                  deve entrar em contato com o suporte através do
                  contato@medxstudy.com.br dentro do prazo.
                </p>
                <p className='text-muted-foreground mb-3'>
                  5.5. Cancelamento: O Usuário pode cancelar sua Assinatura a
                  qualquer momento através das configurações da Conta na
                  Plataforma. O cancelamento entrará em vigor ao final do
                  período de cobrança atual, e o Usuário manterá o acesso aos
                  serviços até essa data. Não haverá reembolso proporcional por
                  períodos não utilizados, exceto nos casos previstos na
                  cláusula 5.4 (arrependimento) ou por determinação legal.
                </p>
                <p className='text-muted-foreground mb-3'>
                  5.6. Reembolso: Fora do direito de arrependimento, o MedxStudy
                  não oferece reembolsos, exceto em casos de falha comprovada na
                  prestação do serviço que não possa ser corrigida, ou conforme
                  exigido por lei. Cada solicitação de reembolso será analisada
                  individualmente.
                </p>
                <p className='text-muted-foreground mb-3'>
                  5.7. Chargeback e Disputa de Pagamento: Em caso de contestação
                  de pagamento (chargeback), o MedxStudy poderá suspender o
                  acesso à Conta do Usuário até a resolução da disputa. O
                  Usuário se compromete a colaborar com o MedxStudy e o provedor
                  de pagamento, fornecendo as informações e documentos
                  necessários para a investigação. Medidas adicionais poderão
                  ser tomadas em caso de fraude comprovada.
                </p>
              </div>
            </section>

            <section className='mb-10 group'>
              <div className='flex items-center gap-3 mb-4'>
                <div className='w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary-lighter flex items-center justify-center text-white font-bold text-sm shadow-lg'>
                  6
                </div>
                <h2 className='text-2xl font-bold text-foreground'>
                  Propriedade Intelectual
                </h2>
              </div>
              <div className='pl-11'>
                <p className='text-muted-foreground mb-3'>
                  6.1. Todo o conteúdo da Plataforma, incluindo textos,
                  gráficos, imagens, logotipos, ícones, software, código-fonte,
                  bancos de dados, métodos pedagógicos, algoritmos e a própria
                  marca MedxStudy são de propriedade exclusiva do MedxStudy ou
                  de seus licenciadores, protegidos por leis de direitos
                  autorais e propriedade intelectual.
                </p>
                <p className='text-muted-foreground mb-3'>
                  6.2. O Usuário recebe uma licença limitada, não exclusiva,
                  intransferível e revogável para acessar e utilizar a
                  Plataforma e seu conteúdo para fins educacionais e pessoais,
                  conforme estes Termos.
                </p>
                <p className='text-muted-foreground mb-3'>
                  6.3. É estritamente proibido ao Usuário:
                </p>
                <ul className='space-y-3 text-muted-foreground'>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>
                      Copiar, reproduzir, distribuir, transmitir, exibir,
                      vender, licenciar ou explorar qualquer conteúdo da
                      Plataforma para fins comerciais ou não autorizados.
                    </span>
                  </li>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>
                      Realizar scraping, mineração de dados, engenharia reversa,
                      descompilação ou desmontagem de qualquer parte da
                      Plataforma.
                    </span>
                  </li>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>
                      Criar obras derivadas ou utilizar o conteúdo da Plataforma
                      de forma que viole os direitos de propriedade intelectual
                      do MedxStudy.
                    </span>
                  </li>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>
                      Compartilhar ou redistribuir o conteúdo da Plataforma de
                      forma massiva ou sistemática.
                    </span>
                  </li>
                </ul>
                <p className='text-muted-foreground mb-3'>
                  <br />
                  6.4. Qualquer conteúdo que o Usuário enviar, publicar ou
                  exibir na Plataforma (se aplicável), como anotações ou
                  respostas, concede ao MedxStudy uma licença mundial, não
                  exclusiva, gratuita, sublicenciável e transferível para usar,
                  reproduzir, distribuir, preparar obras derivadas, exibir e
                  executar esse conteúdo em conexão com a operação da Plataforma
                  e para fins de melhoria dos serviços, sempre respeitando a
                  Política de Privacidade.
                </p>
              </div>
            </section>

            <section className='mb-10 group'>
              <div className='flex items-center gap-3 mb-4'>
                <div className='w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary-lighter flex items-center justify-center text-white font-bold text-sm shadow-lg'>
                  7
                </div>
                <h2 className='text-2xl font-bold text-foreground'>
                  Conduta do Usuário e Conteúdo Proibido
                </h2>
              </div>
              <div className='pl-11'>
                <p className='text-muted-foreground mb-3'>
                  7.1. O Usuário concorda em utilizar a Plataforma de forma
                  ética, legal e em conformidade com estes Termos. É proibido ao
                  Usuário:
                </p>
                <ul className='space-y-3 text-muted-foreground'>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>
                      Violar quaisquer leis ou regulamentos aplicáveis.
                    </span>
                  </li>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>
                      Publicar, transmitir ou disponibilizar qualquer conteúdo
                      ilegal, difamatório, obsceno, ofensivo, discriminatório,
                      ameaçador, que incite à violência ou que viole direitos de
                      terceiros.
                    </span>
                  </li>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>
                      Tentar burlar os mecanismos de segurança ou as
                      funcionalidades da IA da Plataforma.
                    </span>
                  </li>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>
                      Inserir dados de pacientes reais, informações
                      confidenciais de terceiros ou quaisquer Dados Pessoais
                      Sensíveis na Plataforma.
                    </span>
                  </li>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>
                      Praticar qualquer ato que possa prejudicar, desabilitar,
                      sobrecarregar ou comprometer a Plataforma ou a experiência
                      de outros Usuários.
                    </span>
                  </li>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>
                      Utilizar a Plataforma para fins de fraude, spam, phishing
                      ou qualquer atividade maliciosa.
                    </span>
                  </li>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>
                      Tentar obter acesso não autorizado a outras Contas,
                      sistemas ou redes conectadas à Plataforma.
                    </span>
                  </li>
                </ul>
                <p className='text-muted-foreground mb-3'>
                  <br />
                  7.2. O MedxStudy reserva-se o direito de monitorar a conduta e
                  o conteúdo do Usuário na Plataforma. Em caso de violação
                  destes Termos, o MedxStudy poderá, a seu exclusivo critério,
                  tomar as seguintes medidas:
                </p>
                <ul className='space-y-3 text-muted-foreground'>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>Remover o conteúdo proibido.</span>
                  </li>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>Emitir um aviso ao Usuário.</span>
                  </li>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>Suspender temporariamente a Conta do Usuário.</span>
                  </li>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>
                      Encerrar definitivamente a Conta do Usuário, sem direito a
                      reembolso.
                    </span>
                  </li>
                  <li className='flex items-start gap-3'>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
                    <span>Reportar a conduta às autoridades competentes.</span>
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
                  Beta, Alterações na Plataforma e Atualização dos Termos
                </h2>
              </div>
              <div className='pl-11'>
                <p className='text-muted-foreground leading-relaxed text-base'>
                  8.1. O MedxStudy está em fase Beta e em desenvolvimento
                  contínuo. Isso significa que a Plataforma pode apresentar
                  instabilidades, bugs, e que funcionalidades podem ser
                  alteradas, adicionadas ou removidas a qualquer momento, sem
                  aviso prévio. O Usuário reconhece e aceita os riscos inerentes
                  a um produto em fase Beta.
                </p>
                <p className='text-muted-foreground leading-relaxed text-base'>
                  <br />
                  8.2. O MedxStudy reserva-se o direito de modificar, suspender
                  ou descontinuar, temporária ou permanentemente, a Plataforma
                  ou qualquer parte dela, com ou sem aviso prévio.
                </p>
                <p className='text-muted-foreground leading-relaxed text-base'>
                  <br />
                  8.3. Estes Termos podem ser atualizados periodicamente para
                  refletir mudanças na Plataforma, nas leis ou nas práticas de
                  mercado. Notificaremos o Usuário sobre quaisquer alterações
                  significativas através da Plataforma, e-mail ou outros meios
                  de comunicação. O uso continuado da Plataforma após a
                  publicação das alterações constitui aceitação dos novos
                  Termos.
                </p>
              </div>
            </section>

            <section className='mb-10 group'>
              <div className='flex items-center gap-3 mb-4'>
                <div className='w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary-lighter flex items-center justify-center text-white font-bold text-sm shadow-lg'>
                  9
                </div>
                <h2 className='text-2xl font-bold text-foreground'>
                  Limitação de Responsabilidade
                </h2>
              </div>
              <div className='pl-11'>
                <p className='text-muted-foreground leading-relaxed text-base'>
                  9.1. A Plataforma é fornecida "no estado em que se encontra" e
                  "conforme disponível", sem garantias de qualquer tipo,
                  expressas ou implícitas. O MedxStudy não garante que a
                  Plataforma será ininterrupta, livre de erros, segura ou que
                  atenderá a todas as expectativas do Usuário.
                </p>
                <p className='text-muted-foreground leading-relaxed text-base'>
                  <br />
                  9.2. O MedxStudy não será responsável por quaisquer danos
                  diretos, indiretos, incidentais, especiais, consequenciais ou
                  punitivos, incluindo, mas não se limitando a, perda de lucros,
                  dados ou outras perdas intangíveis, resultantes do uso ou da
                  incapacidade de usar a Plataforma, mesmo que o MedxStudy tenha
                  sido avisado da possibilidade de tais danos.
                </p>
                <p className='text-muted-foreground leading-relaxed text-base'>
                  <br />
                  9.3. Em nenhuma hipótese a responsabilidade total do MedxStudy
                  para com o Usuário por todos os danos, perdas e causas de ação
                  excederá o valor pago pelo Usuário ao MedxStudy nos doze (12)
                  meses anteriores à data do evento que deu origem à reclamação.
                </p>
                <p className='text-muted-foreground leading-relaxed text-base'>
                  <br />
                  9.4. O MedxStudy não se responsabiliza por quaisquer danos ou
                  prejuízos decorrentes da utilização indevida da Plataforma, da
                  aplicação de informações obtidas na Plataforma em contextos
                  reais ou da violação das cláusulas de natureza educacional e
                  limitações estabelecidas nestes Termos.
                </p>
              </div>
            </section>

            <section className='mb-10 group'>
              <div className='flex items-center gap-3 mb-4'>
                <div className='w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary-lighter flex items-center justify-center text-white font-bold text-sm shadow-lg'>
                  10
                </div>
                <h2 className='text-2xl font-bold text-foreground'>
                  Indenização
                </h2>
              </div>
              <div className='pl-11'>
                <p className='text-muted-foreground leading-relaxed text-base'>
                  O Usuário concorda em indenizar e isentar o MedxStudy, seus
                  diretores, funcionários, parceiros e agentes de quaisquer
                  reivindicações, responsabilidades, danos, perdas e despesas
                  (incluindo honorários advocatícios razoáveis) decorrentes ou
                  relacionados a: (i) seu acesso ou uso da Plataforma; (ii) sua
                  violação destes Termos; (iii) sua violação de quaisquer
                  direitos de terceiros, incluindo direitos de propriedade
                  intelectual ou privacidade; ou (iv) sua conduta na Plataforma.
                </p>
              </div>
            </section>

            <section className='mb-10 group'>
              <div className='flex items-center gap-3 mb-4'>
                <div className='w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary-lighter flex items-center justify-center text-white font-bold text-sm shadow-lg'>
                  11
                </div>
                <h2 className='text-2xl font-bold text-foreground'>
                  Disposições Gerais
                </h2>
              </div>
              <div className='pl-11'>
                <p className='text-muted-foreground leading-relaxed text-base'>
                  11.1. Comunicações: Todas as comunicações do MedxStudy ao
                  Usuário serão feitas através da Plataforma, e-mail
                  (contato@medxstudy.com.br) ou, se aplicável, via WhatsApp. O
                  Usuário é responsável por manter seus dados de contato
                  atualizados.
                </p>
                <p className='text-muted-foreground leading-relaxed text-base'>
                  <br />
                  11.2. Lei Aplicável e Foro: Estes Termos serão regidos e
                  interpretados de acordo com as leis da República Federativa do
                  Brasil. As partes elegem o foro da comarca de Brasil-SC, para
                  dirimir quaisquer dúvidas ou litígios decorrentes destes
                  Termos, renunciando a qualquer outro, por mais privilegiado
                  que seja, ressalvado o foro do domicílio do consumidor, quando
                  aplicável.
                </p>
                <p className='text-muted-foreground leading-relaxed text-base'>
                  <br />
                  11.3. Resolução de Conflitos: Antes de recorrer ao Poder
                  Judiciário, as partes encorajam a busca por uma solução
                  amigável através do contato com o suporte do MedxStudy pelo
                  contato@medxstudy.com.br.
                </p>
                <p className='text-muted-foreground leading-relaxed text-base'>
                  <br />
                  11.4. Cessão: O Usuário não poderá ceder ou transferir estes
                  Termos ou quaisquer direitos ou obrigações aqui contidos sem o
                  consentimento prévio por escrito do MedxStudy. O MedxStudy
                  poderá ceder ou transferir estes Termos a seu exclusivo
                  critério.
                </p>
                <p className='text-muted-foreground leading-relaxed text-base'>
                  <br />
                  11.5. Tolerância: A omissão ou tolerância do MedxStudy em
                  exigir o estrito cumprimento destes Termos não constituirá
                  novação ou renúncia, nem afetará o direito do MedxStudy de
                  exigir tal cumprimento a qualquer tempo.
                </p>
                <p className='text-muted-foreground leading-relaxed text-base'>
                  <br />
                  11.6. Independência das Cláusulas: Se qualquer disposição
                  destes Termos for considerada inválida ou inexequível, as
                  demais disposições permanecerão em pleno vigor e efeito.
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
