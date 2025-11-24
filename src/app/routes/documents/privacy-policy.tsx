import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router';

export default function PrivacyPolicy() {
  const navigate = useNavigate();

  const handleGoBack = () => {
    navigate(-1);
  };

  return (
    <div className='min-h-screen bg-background text-foreground'>
      <div className='max-w-4xl mx-auto px-6 py-8'>
        <Button variant='outline' onClick={handleGoBack} className='mb-8'>
          ← Voltar
        </Button>

        <div className='text-center mb-12'>
          <h1 className='text-3xl font-bold mb-2'>
            POLÍTICA DE PRIVACIDADE — MEDX
          </h1>
          <p className='text-sm text-muted-foreground'>
            Última atualização: 20 de novembro de 2025
          </p>
        </div>

        <div className='prose prose-lg max-w-none'>
          <p className='text-muted-foreground leading-relaxed mb-8'>
            O MedX, pessoa jurídica de direito privado, valoriza a privacidade e
            a proteção de dados pessoais de seus usuários. Esta Política de
            Privacidade tem como objetivo informar de forma clara e transparente
            como coletamos, utilizamos, armazenamos e protegemos as informações
            pessoais dos usuários de nossa plataforma.
          </p>

          <section className='mb-10'>
            <h2 className='text-xl font-semibold mb-4 pb-2'>
              1. COLETA DE INFORMAÇÕES
            </h2>
            <p className='text-muted-foreground mb-4'>
              Coletamos os seguintes dados:
            </p>
            <ul className='list-disc pl-6 space-y-2 text-muted-foreground'>
              <li>
                Dados de cadastro (nome, e-mail, senha, informações acadêmicas).
              </li>
              <li>
                Dados educacionais (curso, semestre, estado, preferências de
                estudo).
              </li>
              <li>
                Dados de uso (interações com assistentes de IA, histórico de
                conversas, mensagens).
              </li>
            </ul>
          </section>

          <section className='mb-10'>
            <h2 className='text-xl font-semibold mb-4 pb-2'>
              2. USO DAS INFORMAÇÕES
            </h2>
            <p className='text-muted-foreground mb-4'>
              Os dados coletados são utilizados para:
            </p>
            <ul className='list-disc pl-6 space-y-2 text-muted-foreground'>
              <li>
                Personalizar a experiência educacional e recomendações de
                conteúdo.
              </li>
              <li>Melhorar o desempenho dos assistentes de IA.</li>
              <li>Processar pagamentos de assinaturas.</li>
              <li>
                Melhorar a experiência do usuário e segurança da plataforma.
              </li>
              <li>Cumprir obrigações legais.</li>
            </ul>
          </section>

          <section className='mb-10'>
            <h2 className='text-xl font-semibold mb-4 pb-2'>
              3. COMPARTILHAMENTO DE INFORMAÇÕES
            </h2>
            <ul className='list-disc pl-6 space-y-2 text-muted-foreground'>
              <li>
                Não compartilhamos dados pessoais com terceiros, exceto quando
                necessário para a execução dos serviços.
              </li>
              <li>
                Não vendemos ou comercializamos dados pessoais a terceiros.
              </li>
            </ul>
          </section>

          <section className='mb-10'>
            <h2 className='text-xl font-semibold mb-4 pb-2'>
              4. ARMAZENAMENTO E SEGURANÇA
            </h2>
            <ul className='list-disc pl-6 space-y-2 text-muted-foreground'>
              <li>
                Os dados são armazenados em servidores seguros com criptografia
                e backups automáticos.
              </li>
              <li>Senhas são protegidas com hash seguro (bcrypt).</li>
              <li>Comunicação entre cliente e servidor utiliza SSL/TLS.</li>
            </ul>
          </section>

          <section className='mb-10'>
            <h2 className='text-xl font-semibold mb-4 pb-2'>
              5. DIREITOS DO USUÁRIO
            </h2>
            <p className='text-muted-foreground mb-4'>
              O usuário pode, a qualquer momento:
            </p>
            <ul className='list-disc pl-6 space-y-2 text-muted-foreground'>
              <li>Solicitar a exclusão de seus dados pessoais.</li>
              <li>
                Solicitar a exportação de seus dados em formato estruturado.
              </li>
              <li>Corrigir ou atualizar informações de seu perfil.</li>
              <li>
                Revogar o consentimento para uso de dados não obrigatórios.
              </li>
            </ul>
          </section>

          <section className='mb-10'>
            <h2 className='text-xl font-semibold mb-4 pb-2'>
              6. RETENÇÃO DE DADOS
            </h2>
            <p className='text-muted-foreground leading-relaxed'>
              Os dados serão mantidos apenas pelo tempo necessário para cumprir
              as finalidades previstas ou exigências legais.
            </p>
          </section>

          <section className='mb-10'>
            <h2 className='text-xl font-semibold mb-4 pb-2'>
              7. COOKIES E TECNOLOGIAS DE RASTREAMENTO
            </h2>
            <p className='text-muted-foreground mb-4'>
              Podemos utilizar cookies para:
            </p>
            <ul className='list-disc pl-6 space-y-2 text-muted-foreground'>
              <li>Autenticação de sessão.</li>
              <li>Análises de uso e métricas da plataforma.</li>
              <li>Melhorar a experiência de navegação.</li>
            </ul>
          </section>

          <section className='mb-10'>
            <h2 className='text-xl font-semibold mb-4 pb-2'>
              8. ALTERAÇÕES NA POLÍTICA
            </h2>
            <p className='text-muted-foreground leading-relaxed'>
              Podemos atualizar esta Política periodicamente. A versão
              atualizada será sempre publicada dentro da plataforma.
            </p>
          </section>

          <section className='mb-12'>
            <h2 className='text-xl font-semibold mb-4 pb-2'>9. CONTATO</h2>
            <p className='text-muted-foreground leading-relaxed'>
              Para exercer seus direitos relacionados à privacidade:
              privacidade@medx.com.br
            </p>
          </section>
        </div>

        <div className='text-center'>
          <Button variant='outline' onClick={handleGoBack}>
            Voltar
          </Button>
        </div>
      </div>
    </div>
  );
}
