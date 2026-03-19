import {
  LegalDocumentLayout,
  LegalLi,
  LegalMail,
  LegalP,
  LegalSection,
  LegalSubheading,
  LegalUl,
} from './legal-document-layout';

export default function PrivacyPolicy() {
  return (
    <LegalDocumentLayout
      active='privacy'
      eyebrow='MedxStudy'
      title='Política de privacidade'
      subtitle='Como o MedxStudy trata seus dados pessoais. Este documento descreve como coletamos, usamos, armazenamos e protegemos seus dados.'
      effectiveLabel='Vigência a partir de 26 de fevereiro de 2026'
    >
      <LegalP>
        A sua privacidade é muito importante para nós do MedxStudy. Esta
        Política de Privacidade descreve como MEDXIA SOLUCOES INTELIGENTES LTDA,
        inscrita no CNPJ sob o nº 62.766.054/0001-10, com sede em R MARCOLINA DA
        SILVA D, 47E, SAIC, CHAPECÓ-SC (“MedxStudy”, “nós” ou “nosso”), coleta,
        usa, armazena, compartilha e protege os Dados Pessoais dos Usuários da
        plataforma MedxStudy (o “Serviço”).
      </LegalP>
      <LegalP>
        Ao utilizar o Serviço, você concorda com a coleta e o uso de suas
        informações conforme descrito nesta Política de Privacidade.
        Recomendamos que você leia este documento atentamente.
      </LegalP>

      <LegalSection title='Definições'>
        <LegalP>
          Para os fins desta Política, aplicam-se as definições da Lei Geral de
          Proteção de Dados Pessoais (Lei nº 13.709/2018 - LGPD) e as seguintes:
        </LegalP>
        <LegalUl>
          <LegalLi>
            <strong className='text-foreground font-sans'>
              Dados Pessoais:
            </strong>{' '}
            Qualquer informação relacionada a pessoa natural identificada ou
            identificável.
          </LegalLi>
          <LegalLi>
            <strong className='text-foreground font-sans'>
              Dados Pessoais Sensíveis:
            </strong>{' '}
            Dados sobre origem racial ou étnica, convicção religiosa, opinião
            política, filiação a sindicato ou a organização de caráter
            religioso, filosófico ou político, dado referente à saúde ou à vida
            sexual, dado genético ou biométrico, quando vinculado a uma pessoa
            natural.
          </LegalLi>
          <LegalLi>
            <strong className='text-foreground font-sans'>
              Dados Educacionais:
            </strong>{' '}
            Dados de desempenho, progresso, interações e resultados do Usuário
            na Plataforma, utilizados para personalizar o aprendizado e melhorar
            o Serviço. Não são considerados Dados Pessoais Sensíveis de saúde.
          </LegalLi>
          <LegalLi>
            <strong className='text-foreground font-sans'>Titular:</strong> A
            pessoa natural a quem se referem os Dados Pessoais.
          </LegalLi>
          <LegalLi>
            <strong className='text-foreground font-sans'>Controlador:</strong>{' '}
            O MedxStudy, responsável pelas decisões referentes ao tratamento de
            Dados Pessoais.
          </LegalLi>
          <LegalLi>
            <strong className='text-foreground font-sans'>Operador:</strong>{' '}
            Pessoa natural ou jurídica que realiza o tratamento de Dados
            Pessoais em nome do Controlador.
          </LegalLi>
          <LegalLi>
            <strong className='text-foreground font-sans'>
              Suboperadores:
            </strong>{' '}
            Terceiros contratados pelo MedxStudy (ou por nossos Operadores) para
            auxiliar na prestação do Serviço, que também tratam Dados Pessoais.
          </LegalLi>
          <LegalLi>
            <strong className='text-foreground font-sans'>Tratamento:</strong>{' '}
            Toda operação realizada com Dados Pessoais, como coleta, produção,
            recepção, classificação, utilização, acesso, reprodução,
            transmissão, distribuição, processamento, arquivamento,
            armazenamento, eliminação, avaliação ou controle da informação,
            modificação, comunicação, transferência, difusão ou extração.
          </LegalLi>
          <LegalLi>
            <strong className='text-foreground font-sans'>
              IA/Conteúdo Gerado:
            </strong>{' '}
            Conteúdo, respostas, sugestões ou análises produzidos por sistemas
            de Inteligência Artificial integrados à Plataforma.
          </LegalLi>
        </LegalUl>
      </LegalSection>

      <LegalSection title='Quais dados pessoais coletamos'>
        <LegalP>
          Coletamos os seguintes tipos de Dados Pessoais para as finalidades
          descritas nesta Política:
        </LegalP>
        <LegalSubheading title='2.1. Dados de cadastro'>
          <LegalUl>
            <LegalLi>Nome completo: Para identificação do Usuário.</LegalLi>
            <LegalLi>
              Endereço de e-mail: Para comunicação, login e recuperação de
              senha.
            </LegalLi>
            <LegalLi>
              Instituição de ensino (faculdade): Para personalização da
              experiência e estatísticas educacionais.
            </LegalLi>
            <LegalLi>
              Período/Ano de curso: Para personalização da experiência e
              estatísticas educacionais.
            </LegalLi>
            <LegalLi>Senha: Armazenada de forma criptografada.</LegalLi>
          </LegalUl>
        </LegalSubheading>
        <LegalSubheading title='2.2. Dados de contato'>
          <LegalUl>
            <LegalLi>
              Número de WhatsApp (opcional): Para envio de comunicações
              importantes, atualizações e suporte, caso o Usuário opte por
              fornecê-lo.
            </LegalLi>
          </LegalUl>
        </LegalSubheading>
        <LegalSubheading title='2.3. Dados de pagamento'>
          <LegalUl>
            <LegalLi>
              Informações de transação: Data, valor, status do pagamento.
            </LegalLi>
            <LegalLi>
              Dados parciais do cartão: O MedxStudy não armazena dados completos
              de cartão de crédito. As informações de pagamento são coletadas e
              processadas diretamente pelo nosso provedor de serviços de
              pagamento terceiro (Stripe), que é certificado e responsável pela
              segurança desses dados.
            </LegalLi>
          </LegalUl>
        </LegalSubheading>
        <LegalSubheading title='2.4. Dados de uso e desempenho (Dados Educacionais)'>
          <LegalUl>
            <LegalLi>
              Interações com a Plataforma: Cliques, tempo de uso,
              funcionalidades acessadas.
            </LegalLi>
            <LegalLi>
              Progresso de estudo: Módulos concluídos, questões respondidas,
              acertos e erros.
            </LegalLi>
            <LegalLi>
              Resultados de simulações e testes: Desempenho em atividades
              avaliativas.
            </LegalLi>
            <LegalLi>
              Feedback e anotações: Conteúdo gerado pelo Usuário na Plataforma.
            </LegalLi>
            <LegalLi>
              Padrões de aprendizado: Análise de como o Usuário interage com o
              conteúdo para otimização da experiência.
            </LegalLi>
          </LegalUl>
        </LegalSubheading>
        <LegalSubheading title='2.5. Dados de dispositivo e conexão'>
          <LegalUl>
            <LegalLi>
              Endereço IP, tipo de navegador, sistema operacional,
              identificadores de dispositivo, informações de rede móvel.
            </LegalLi>
            <LegalLi>
              Logs de acesso: Registros de data e hora de acesso à Plataforma.
            </LegalLi>
          </LegalUl>
        </LegalSubheading>
        <LegalSubheading title='2.6. Dados de cookies e tecnologias similares'>
          <LegalP>
            Conforme detalhado em nossa Política de Cookies, coletamos
            informações sobre sua navegação para autenticação, personalização,
            análise e marketing.
          </LegalP>
        </LegalSubheading>
      </LegalSection>

      <LegalSection title='Como usamos seus dados pessoais (finalidades e bases legais)'>
        <LegalP>
          Utilizamos seus Dados Pessoais para as seguintes finalidades, com as
          respectivas bases legais conforme a LGPD:
        </LegalP>
        <LegalSubheading title='3.1. Prestação e manutenção do Serviço (Execução de Contrato)'>
          <LegalUl>
            <LegalLi>Criar e gerenciar sua Conta.</LegalLi>
            <LegalLi>Fornecer acesso às funcionalidades da Plataforma.</LegalLi>
            <LegalLi>
              Personalizar sua experiência de aprendizado com base em seus Dados
              Educacionais.
            </LegalLi>
            <LegalLi>Processar pagamentos de Assinaturas.</LegalLi>
            <LegalLi>
              Comunicar-se sobre o Serviço, atualizações e suporte.
            </LegalLi>
          </LegalUl>
        </LegalSubheading>
        <LegalSubheading title='3.2. Melhoria e desenvolvimento do Serviço (Legítimo Interesse)'>
          <LegalUl>
            <LegalLi>
              Analisar o uso da Plataforma para identificar tendências,
              aprimorar funcionalidades e desenvolver novos recursos.
            </LegalLi>
            <LegalLi>Monitorar e otimizar o desempenho da Plataforma.</LegalLi>
            <LegalLi>
              Realizar pesquisas e análises para entender as necessidades dos
              Usuários.
            </LegalLi>
            <LegalLi>
              Garantir a qualidade e relevância do Conteúdo Gerado por IA.
            </LegalLi>
          </LegalUl>
          <LegalP>
            Sempre buscamos minimizar o impacto na sua privacidade e garantir
            que nossos interesses legítimos não se sobreponham aos seus direitos
            e liberdades fundamentais.
          </LegalP>
        </LegalSubheading>
        <LegalSubheading title='3.3. Segurança e prevenção de fraudes (Legítimo Interesse e Obrigação Legal)'>
          <LegalUl>
            <LegalLi>
              Proteger a Plataforma contra acessos não autorizados, fraudes e
              atividades maliciosas.
            </LegalLi>
            <LegalLi>
              Verificar a identidade do Usuário e prevenir o compartilhamento de
              contas.
            </LegalLi>
            <LegalLi>Manter a integridade dos dados e sistemas.</LegalLi>
            <LegalLi>
              Cumprir com obrigações legais e regulatórias de segurança da
              informação.
            </LegalLi>
          </LegalUl>
        </LegalSubheading>
        <LegalSubheading title='3.4. Comunicações e marketing (Legítimo Interesse ou Consentimento)'>
          <LegalUl>
            <LegalLi>
              Enviar notificações sobre o Serviço, dicas de estudo e informações
              relevantes.
            </LegalLi>
            <LegalLi>
              Comunicações de marketing sobre novos produtos, promoções ou
              ofertas, caso você tenha consentido ou se tivermos um legítimo
              interesse para tal, sempre com opção de descadastro.
            </LegalLi>
          </LegalUl>
        </LegalSubheading>
        <LegalSubheading title='3.5. Cumprimento de obrigações legais e regulatórias (Obrigação Legal)'>
          <LegalUl>
            <LegalLi>
              Manter registros de acesso à aplicação, conforme o Marco Civil da
              Internet.
            </LegalLi>
            <LegalLi>
              Atender a requisições de autoridades judiciais ou administrativas.
            </LegalLi>
            <LegalLi>Cumprir com obrigações fiscais e contábeis.</LegalLi>
          </LegalUl>
        </LegalSubheading>
      </LegalSection>

      <LegalSection title='Como compartilhamos seus dados pessoais'>
        <LegalP>
          O MedxStudy não vende seus Dados Pessoais. Podemos compartilhar suas
          informações com terceiros apenas nas seguintes situações e sempre com
          as devidas salvaguardas:
        </LegalP>
        <LegalSubheading title='4.1. Provedores de Serviços (Operadores e Suboperadores)'>
          <LegalP>
            Contratamos empresas para nos auxiliar na operação da Plataforma,
            como:
          </LegalP>
          <LegalUl>
            <LegalLi>
              Hospedagem e infraestrutura: AWS (backend, banco de dados), Vercel
              (frontend), MongoDB Atlas (banco de dados).
            </LegalLi>
            <LegalLi>Processamento de pagamentos: Stripe.</LegalLi>
            <LegalLi>
              Serviços de e-mail e CRM: Ferramentas de e-mail/CRM.
            </LegalLi>
            <LegalLi>
              Inteligência Artificial: Claude (como subprocessador para geração
              de conteúdo e análise).
            </LegalLi>
            <LegalLi>Análise de dados: Ferramentas de análise.</LegalLi>
            <LegalLi>Gestão interna: Notion.</LegalLi>
          </LegalUl>
          <LegalP>
            Esses provedores atuam como nossos Operadores ou Suboperadores e são
            contratualmente obrigados a proteger seus Dados Pessoais e
            utilizá-los apenas para as finalidades específicas para as quais
            foram contratados, em conformidade com a LGPD e esta Política.
          </LegalP>
        </LegalSubheading>
        <LegalSubheading title='4.2. Autoridades legais e regulatórias (Obrigação Legal)'>
          <LegalP>
            Podemos divulgar seus Dados Pessoais se exigido por lei, ordem
            judicial ou requisição de autoridades governamentais competentes.
          </LegalP>
        </LegalSubheading>
        <LegalSubheading title='4.3. Transações corporativas (Legítimo Interesse)'>
          <LegalP>
            Em caso de fusão, aquisição, venda de ativos ou outra transação
            corporativa, seus Dados Pessoais podem ser transferidos como parte
            dos ativos da empresa, sempre garantindo a continuidade da proteção
            de seus dados.
          </LegalP>
        </LegalSubheading>
      </LegalSection>

      <LegalSection title='Transferência internacional de dados'>
        <LegalP>
          Alguns de nossos Operadores e Suboperadores podem estar localizados ou
          processar Dados Pessoais em outros países, como os Estados Unidos (ex:
          AWS, Stripe, Claude, MongoDB Atlas, Notion, Meta). Nesses casos, o
          MedxStudy garante que essas transferências são realizadas em
          conformidade com a LGPD, utilizando mecanismos legais apropriados,
          como cláusulas contratuais padrão (Standard Contractual Clauses -
          SCCs) ou outras garantias que assegurem um nível adequado de proteção
          aos seus Dados Pessoais.
        </LegalP>
      </LegalSection>

      <LegalSection title='Segurança dos dados pessoais'>
        <LegalP>
          O MedxStudy adota medidas técnicas e administrativas de segurança para
          proteger seus Dados Pessoais contra acesso não autorizado, perda,
          alteração, divulgação ou destruição indevida. Nossas medidas incluem:
        </LegalP>
        <LegalUl>
          <LegalLi>
            Controle de Acesso: Apenas pessoal autorizado tem acesso aos Dados
            Pessoais, limitado ao estritamente necessário para suas funções.
          </LegalLi>
          <LegalLi>
            Criptografia: Utilização de criptografia para dados em trânsito
            (TLS/SSL) e em repouso (em bancos de dados e armazenamentos).
          </LegalLi>
          <LegalLi>
            Senhas Fortes: Exigência de senhas robustas e, para acesso
            administrativo, recomendação/obrigação de autenticação multifator
            (MFA).
          </LegalLi>
          <LegalLi>
            Backup e Recuperação: Rotinas de backup regulares com retenção de 30
            dias para garantir a disponibilidade e recuperação dos dados em caso
            de incidentes.
          </LegalLi>
          <LegalLi>
            Gerenciamento de Vulnerabilidades: Monitoramento contínuo e
            aplicação de patches de segurança para proteger contra
            vulnerabilidades conhecidas.
          </LegalLi>
          <LegalLi>
            Conscientização: Treinamento da equipe sobre as melhores práticas de
            segurança da informação e privacidade.
          </LegalLi>
          <LegalLi>
            Acordos com Fornecedores: Cláusulas contratuais com nossos
            Operadores e Suboperadores que exigem a adoção de medidas de
            segurança adequadas.
          </LegalLi>
        </LegalUl>
        <LegalP>
          É importante ressaltar que nenhuma transmissão de dados pela internet
          é 100% segura. Embora nos esforcemos para proteger seus Dados
          Pessoais, não podemos garantir a segurança absoluta das informações
          transmitidas à Plataforma. O Usuário também tem um papel fundamental
          na proteção de seus dados, mantendo suas credenciais de acesso
          seguras.
        </LegalP>
      </LegalSection>

      <LegalSection title='Retenção dos dados pessoais'>
        <LegalP>
          Retemos seus Dados Pessoais apenas pelo tempo necessário para cumprir
          as finalidades para as quais foram coletados, incluindo a prestação do
          Serviço, o cumprimento de obrigações legais, a resolução de disputas e
          a aplicação de nossos acordos.
        </LegalP>
        <LegalUl>
          <LegalLi>
            Dados de Cadastro e Educacionais: Mantidos enquanto sua Conta
            estiver ativa e por um período adicional após o encerramento da
            Conta (ex: 90 dias), para fins de auditoria, defesa em processos e
            cumprimento de obrigações legais.
          </LegalLi>
          <LegalLi>
            Logs de Acesso: Mantidos por um período mínimo de 6 (seis) meses,
            conforme o Marco Civil da Internet, e por até 1 (um) ano para fins
            de segurança e auditoria.
          </LegalLi>
          <LegalLi>
            Dados de Pagamento: Retidos pelo tempo necessário para fins fiscais,
            contábeis e de auditoria, conforme a legislação aplicável.
          </LegalLi>
        </LegalUl>
        <LegalP>
          Após o término do período de retenção, seus Dados Pessoais serão
          eliminados ou anonimizados, de forma que não possam mais ser
          associados a você.
        </LegalP>
      </LegalSection>

      <LegalSection title='Seus direitos como titular dos dados'>
        <LegalP>
          Conforme a LGPD, você tem os seguintes direitos em relação aos seus
          Dados Pessoais:
        </LegalP>
        <LegalUl>
          <LegalLi>
            Confirmação e Acesso: Confirmar a existência de tratamento e acessar
            seus Dados Pessoais que possuímos.
          </LegalLi>
          <LegalLi>
            Correção: Solicitar a correção de dados incompletos, inexatos ou
            desatualizados.
          </LegalLi>
          <LegalLi>
            Anonimização, Bloqueio ou Eliminação: Solicitar a anonimização,
            bloqueio ou eliminação de dados desnecessários, excessivos ou
            tratados em desconformidade com a LGPD.
          </LegalLi>
          <LegalLi>
            Portabilidade: Solicitar a portabilidade dos seus Dados Pessoais a
            outro fornecedor de serviço ou produto, mediante requisição
            expressa.
          </LegalLi>
          <LegalLi>
            Eliminação: Solicitar a eliminação dos Dados Pessoais tratados com
            base no seu consentimento, exceto nas hipóteses de guarda
            obrigatória por lei.
          </LegalLi>
          <LegalLi>
            Informação sobre Compartilhamento: Obter informações sobre as
            entidades públicas e privadas com as quais o MedxStudy realizou uso
            compartilhado de dados.
          </LegalLi>
          <LegalLi>
            Informação sobre o Consentimento: Obter informações sobre a
            possibilidade de não fornecer consentimento e sobre as consequências
            da negativa.
          </LegalLi>
          <LegalLi>
            Revogação do Consentimento: Revogar o consentimento a qualquer
            momento, sem que isso afete a legalidade do tratamento realizado
            antes da revogação.
          </LegalLi>
          <LegalLi>
            Oposição: Opor-se a tratamento realizado com fundamento em outras
            bases legais, em caso de descumprimento da LGPD.
          </LegalLi>
        </LegalUl>
        <LegalP>
          Para exercer qualquer um desses direitos, entre em contato com nosso
          Encarregado de Dados (DPO) através do e-mail{' '}
          <LegalMail address='contato@medxstudy.com.br' />. Responderemos à sua
          solicitação no prazo legal.
        </LegalP>
      </LegalSection>

      <LegalSection title='Encarregado de dados (DPO)'>
        <LegalP>
          O MedxStudy possui um Encarregado de Dados (DPO) responsável por atuar
          como canal de comunicação entre o MedxStudy, os Titulares dos dados e
          a Autoridade Nacional de Proteção de Dados (ANPD).
        </LegalP>
        <LegalP>
          Você pode entrar em contato com nosso DPO para quaisquer questões
          relacionadas à sua privacidade ou a esta Política através do e-mail:{' '}
          <LegalMail address='contato@medxstudy.com.br' />.
        </LegalP>
      </LegalSection>

      <LegalSection title='Alterações a esta Política de Privacidade'>
        <LegalP>
          Esta Política de Privacidade pode ser atualizada periodicamente para
          refletir mudanças em nossas práticas de privacidade, na legislação ou
          nas funcionalidades da Plataforma. Notificaremos você sobre quaisquer
          alterações significativas através da Plataforma, e-mail ou outros
          meios de comunicação. O uso continuado do Serviço após a publicação
          das alterações constitui aceitação da nova Política de Privacidade.
        </LegalP>
      </LegalSection>
    </LegalDocumentLayout>
  );
}
