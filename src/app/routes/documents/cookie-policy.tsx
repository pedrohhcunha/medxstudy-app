import {
  LegalDocumentLayout,
  LegalLi,
  LegalLink,
  LegalMail,
  LegalP,
  LegalSection,
  LegalSubheading,
  LegalUl,
} from './legal-document-layout';

export default function CookiePolicy() {
  return (
    <LegalDocumentLayout
      active='cookies'
      eyebrow='MedxStudy'
      title='Política de cookies'
      subtitle='Como o MedxStudy utiliza cookies e tecnologias similares. Este documento explica o uso de cookies e suas opções de gerenciamento.'
      effectiveLabel='Vigência a partir de 26 de fevereiro de 2026'
    >
      <LegalP>
        Esta Política de Cookies explica como a MEDXIA SOLUCOES INTELIGENTES
        LTDA, inscrita no CNPJ sob o nº 62.766.054/0001-10, com sede em R
        MARCOLINA DA SILVA D, 47E, SAIC, CHAPECÓ-SC (“MedxStudy”, “nós” ou
        “nosso”), utiliza cookies e tecnologias similares em sua plataforma
        MedxStudy (o “Serviço”).
      </LegalP>
      <LegalP>
        Ao utilizar o Serviço, você concorda com o uso de cookies de acordo com
        esta Política de Cookies e nossa Política de Privacidade.
      </LegalP>

      <LegalSection title='O que são cookies?'>
        <LegalP>
          Cookies são pequenos arquivos de texto que são armazenados no seu
          navegador ou dispositivo (computador, tablet, smartphone) quando você
          visita um site ou aplicativo. Eles permitem que o site ou aplicativo
          “lembre” suas ações e preferências ao longo do tempo, como login,
          idioma, tamanho da fonte e outras configurações de exibição.
        </LegalP>
      </LegalSection>

      <LegalSection title='Como usamos cookies'>
        <LegalP>
          Utilizamos cookies e tecnologias similares para diversas finalidades,
          incluindo:
        </LegalP>
        <LegalSubheading title='2.1. Cookies essenciais/estritamente necessários'>
          <LegalP>
            São indispensáveis para o funcionamento básico da Plataforma,
            permitindo que você navegue e utilize suas funcionalidades
            essenciais, como acesso a áreas seguras da Conta e processamento de
            pagamentos. Sem esses cookies, o Serviço não funcionaria
            corretamente.
          </LegalP>
          <LegalP>
            <strong className='text-foreground font-sans'>Base legal:</strong>{' '}
            Execução de Contrato (para fornecer o Serviço solicitado).
          </LegalP>
        </LegalSubheading>
        <LegalSubheading title='2.2. Cookies de desempenho/análise'>
          <LegalP>
            Coletam informações sobre como os Usuários utilizam a Plataforma
            (ex.: páginas mais visitadas, tempo gasto, mensagens de erro). Esses
            cookies nos ajudam a entender e melhorar o desempenho do Serviço. As
            informações são geralmente agregadas e anônimas.
          </LegalP>
          <LegalP>
            <strong className='text-foreground font-sans'>Base legal:</strong>{' '}
            Legítimo Interesse (para melhorar a experiência do Usuário e o
            desempenho da Plataforma).
          </LegalP>
        </LegalSubheading>
        <LegalSubheading title='2.3. Cookies de funcionalidade'>
          <LegalP>
            Permitem que a Plataforma se lembre das suas escolhas (ex.: idioma,
            região) e ofereça funcionalidades aprimoradas e mais personalizadas.
          </LegalP>
          <LegalP>
            <strong className='text-foreground font-sans'>Base legal:</strong>{' '}
            Legítimo Interesse (para personalizar a experiência do Usuário).
          </LegalP>
        </LegalSubheading>
        <LegalSubheading title='2.4. Cookies de publicidade/marketing'>
          <LegalP>
            São utilizados para exibir anúncios mais relevantes para você e seus
            interesses, tanto dentro quanto fora da Plataforma. Eles também
            podem ser usados para limitar o número de vezes que você vê um
            anúncio e medir a eficácia das campanhas publicitárias. Podemos usar
            ferramentas como Meta para essa finalidade.
          </LegalP>
          <LegalP>
            <strong className='text-foreground font-sans'>Base legal:</strong>{' '}
            Consentimento (quando exigido) ou Legítimo Interesse (para marketing
            direcionado, com opção de descadastro).
          </LegalP>
        </LegalSubheading>
      </LegalSection>

      <LegalSection title='Tipos de cookies utilizados'>
        <LegalUl>
          <LegalLi>
            <strong className='text-foreground font-sans'>
              Cookies de sessão:
            </strong>{' '}
            São temporários e são apagados do seu dispositivo quando você fecha
            o navegador.
          </LegalLi>
          <LegalLi>
            <strong className='text-foreground font-sans'>
              Cookies persistentes:
            </strong>{' '}
            Permanecem no seu dispositivo por um período mais longo ou até que
            você os exclua manualmente.
          </LegalLi>
        </LegalUl>
      </LegalSection>

      <LegalSection title='Cookies de terceiros'>
        <LegalP>
          Podemos permitir que terceiros, como provedores de serviços de análise
          (ex.: Google Analytics) e redes de publicidade (ex.: Meta), coloquem
          cookies em seu dispositivo através da Plataforma. Esses cookies são
          controlados por esses terceiros e estão sujeitos às suas próprias
          políticas de privacidade.
        </LegalP>
      </LegalSection>

      <LegalSection title='Gerenciamento de cookies'>
        <LegalP>
          Você tem o direito de escolher se aceita ou não os cookies. A maioria
          dos navegadores permite que você gerencie suas preferências de
          cookies. Você pode configurar seu navegador para recusar todos os
          cookies ou para indicar quando um cookie está sendo enviado. No
          entanto, se você desativar os cookies essenciais, algumas partes da
          Plataforma podem não funcionar corretamente.
        </LegalP>
        <LegalP>
          Para gerenciar suas preferências de cookies, consulte as configurações
          do seu navegador:
        </LegalP>
        <LegalUl>
          <LegalLi>
            Google Chrome:{' '}
            <LegalLink href='https://support.google.com/chrome/answer/95647'>
              support.google.com/chrome/answer/95647
            </LegalLink>
          </LegalLi>
          <LegalLi>
            Mozilla Firefox:{' '}
            <LegalLink href='https://support.mozilla.org/pt-BR/kb/gerencie-configuracoes-de-armazenamento-local-de-sites'>
              support.mozilla.org/pt-BR/kb/gerencie-configuracoes-de-armazenamento-local-de-sites
            </LegalLink>
          </LegalLi>
          <LegalLi>
            Microsoft Edge:{' '}
            <LegalLink href='https://support.microsoft.com/pt-br/microsoft-edge/excluir-cookies-no-microsoft-edge-63947406-40ac-b6dd-2743-496a5c3e'>
              support.microsoft.com (Edge — excluir cookies)
            </LegalLink>
          </LegalLi>
          <LegalLi>
            Apple Safari:{' '}
            <LegalLink href='https://support.apple.com/pt-br/guide/safari/sfri11471/mac'>
              support.apple.com (Safari)
            </LegalLink>
          </LegalLi>
        </LegalUl>
        <LegalP>
          Você também pode optar por não participar de redes de publicidade de
          terceiros visitando sites como a Network Advertising Initiative (NAI)
          ou a Digital Advertising Alliance (DAA).
        </LegalP>
      </LegalSection>

      <LegalSection title='Alterações a esta Política de Cookies'>
        <LegalP>
          Esta Política de Cookies pode ser atualizada periodicamente para
          refletir mudanças em nossas práticas de cookies ou na legislação.
          Notificaremos você sobre quaisquer alterações significativas através
          da Plataforma, e-mail ou outros meios de comunicação. O uso continuado
          do Serviço após a publicação das alterações constitui aceitação da
          nova Política de Cookies.
        </LegalP>
      </LegalSection>

      <LegalSection title='Contato'>
        <LegalP>
          Se você tiver alguma dúvida sobre esta Política de Cookies, entre em
          contato com nosso Encarregado de Dados (DPO) através do e-mail:{' '}
          <LegalMail address='contato@medxstudy.com.br' />.
        </LegalP>
      </LegalSection>
    </LegalDocumentLayout>
  );
}
