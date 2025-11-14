import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { SquareLock02Icon } from 'hugeicons-react';

export const PrivacyPolicyTab = () => {
  return (
    <Card className='shadow-lg'>
      <CardHeader className='pb-4'>
        <div className='flex items-center gap-3'>
          <div className='w-12 h-12 rounded-full bg-blue-50 dark:bg-blue-900/40 flex items-center justify-center shrink-0'>
            <SquareLock02Icon className='w-6 h-6 text-blue-600 dark:text-blue-300' />
          </div>
          <div>
            <CardTitle className='text-xl font-bold'>
              Política de Privacidade
            </CardTitle>
            <CardDescription>MedX - Proteção de Dados</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className='space-y-4 text-sm leading-relaxed'>
        <div className='space-y-3'>
          <div>
            <h3 className='font-medium'>1. Coleta de Informações</h3>
            <p>Coletamos os seguintes dados:</p>
            <ul className='list-disc pl-5 space-y-1'>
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
          </div>
          <div>
            <h3 className='font-medium'>2. Uso das Informações</h3>
            <p>Os dados coletados são utilizados para:</p>
            <ul className='list-disc pl-5 space-y-1'>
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
          </div>
          <div>
            <h3 className='font-medium'>3. Compartilhamento de Informações</h3>
            <ul className='list-disc pl-5 space-y-1'>
              <li>
                Não compartilhamos dados pessoais com terceiros, exceto quando
                necessário para a execução dos serviços.
              </li>
              <li>
                Não vendemos ou comercializamos dados pessoais a terceiros.
              </li>
            </ul>
          </div>
          <div>
            <h3 className='font-medium'>4. Armazenamento e Segurança</h3>
            <ul className='list-disc pl-5 space-y-1'>
              <li>
                Os dados são armazenados em servidores seguros com criptografia
                e backups automáticos.
              </li>
              <li>Senhas são protegidas com hash seguro (bcrypt).</li>
              <li>Comunicação entre cliente e servidor utiliza SSL/TLS.</li>
            </ul>
          </div>
          <div>
            <h3 className='font-medium'>5. Direitos do Usuário</h3>
            <p>O usuário pode, a qualquer momento:</p>
            <ul className='list-disc pl-5 space-y-1'>
              <li>Solicitar a exclusão de seus dados pessoais.</li>
              <li>
                Solicitar a exportação de seus dados em formato estruturado.
              </li>
              <li>Corrigir ou atualizar informações de seu perfil.</li>
              <li>
                Revogar o consentimento para uso de dados não obrigatórios.
              </li>
            </ul>
          </div>
          <div>
            <h3 className='font-medium'>6. Retenção de Dados</h3>
            <p>
              Os dados serão mantidos apenas pelo tempo necessário para cumprir
              as finalidades previstas ou exigências legais.
            </p>
          </div>
          <div>
            <h3 className='font-medium'>
              7. Cookies e Tecnologias de Rastreamento
            </h3>
            <p>Podemos utilizar cookies para:</p>
            <ul className='list-disc pl-5 space-y-1'>
              <li>Autenticação de sessão.</li>
              <li>Análises de uso e métricas da plataforma.</li>
              <li>Melhorar a experiência de navegação.</li>
            </ul>
          </div>
          <div>
            <h3 className='font-medium'>8. Alterações na Política</h3>
            <p>
              Podemos atualizar esta Política periodicamente. A versão
              atualizada será sempre publicada dentro da plataforma.
            </p>
          </div>
          <div>
            <h3 className='font-medium'>9. Contato</h3>
            <p>
              Para exercer seus direitos relacionados à privacidade:
              privacidade@medx.com.br
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
