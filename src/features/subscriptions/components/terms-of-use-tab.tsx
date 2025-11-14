import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { DocumentValidationIcon } from 'hugeicons-react';

export const TermsOfUseTab = () => {
  return (
    <Card className='shadow-lg'>
      <CardHeader className='pb-4'>
        <div className='flex items-center gap-3'>
          <div className='w-12 h-12 rounded-full bg-blue-50 dark:bg-blue-900/40 flex items-center justify-center'>
            <DocumentValidationIcon className='w-6 h-6 text-blue-600 dark:text-blue-300' />
          </div>
          <div>
            <CardTitle className='text-xl font-bold'>Termos de Uso</CardTitle>
            <CardDescription>MedX - Plataforma de Educação</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className='space-y-4 text-sm leading-relaxed'>
        <div className='space-y-3'>
          <div>
            <h3 className='font-medium'>1. Aceitação dos Termos</h3>
            <p>
              Ao acessar e utilizar a plataforma MedX, você concorda com estes
              Termos de Uso e com a Política de Privacidade. Caso não concorde,
              deve interromper o uso imediatamente.
            </p>
          </div>
          <div>
            <h3 className='font-medium'>2. Definições</h3>
            <ul className='list-disc pl-5 space-y-1'>
              <li>
                <strong>Estudante</strong>: pessoa física que utiliza a
                plataforma para acessar conteúdo educacional e interagir com
                assistentes de IA.
              </li>
              <li>
                <strong>Administrador</strong>: responsável pela gestão da
                plataforma e moderação do uso.
              </li>
            </ul>
          </div>
          <div>
            <h3 className='font-medium'>3. Cadastro e Conta</h3>
            <ul className='list-disc pl-5 space-y-1'>
              <li>
                O usuário deve fornecer informações verdadeiras, completas e
                atualizadas.
              </li>
              <li>
                O uso de dados falsos, incompletos ou de terceiros sem
                autorização pode resultar na suspensão ou exclusão da conta.
              </li>
              <li>
                O usuário é responsável por manter a confidencialidade de sua
                senha e pelo uso de sua conta.
              </li>
            </ul>
          </div>
          <div>
            <h3 className='font-medium'>4. Uso da Plataforma</h3>
            <p>
              O MedX oferece uma plataforma educacional com assistentes de IA
              para auxiliar estudantes em seus estudos.
            </p>
            <p className='mt-2'>É proibido:</p>
            <ul className='list-disc pl-5 space-y-1'>
              <li>
                Usar a plataforma para fins ilegais, discriminatórios ou
                abusivos.
              </li>
              <li>
                Compartilhar informações confidenciais de terceiros sem
                autorização.
              </li>
              <li>
                Tentar acessar dados ou contas de outros usuários sem permissão.
              </li>
            </ul>
          </div>
          <div>
            <h3 className='font-medium'>5. Assinaturas e Pagamentos</h3>
            <ul className='list-disc pl-5 space-y-1'>
              <li>
                Alguns recursos da plataforma são oferecidos mediante assinatura
                paga.
              </li>
              <li>
                As condições de preço, cobrança e cancelamento serão informadas
                no momento da contratação.
              </li>
              <li>
                O não pagamento pode resultar na suspensão do acesso a recursos
                premium.
              </li>
            </ul>
          </div>
          <div>
            <h3 className='font-medium'>6. Responsabilidades</h3>
            <ul className='list-disc pl-5 space-y-1'>
              <li>
                O MedX não garante resultados específicos de aprendizado ou
                desempenho acadêmico.
              </li>
              <li>
                Cada usuário é responsável pelas informações que fornece e pelas
                interações realizadas.
              </li>
              <li>
                O MedX poderá suspender ou encerrar contas que violem estes
                Termos.
              </li>
            </ul>
          </div>
          <div>
            <h3 className='font-medium'>7. Privacidade e Proteção de Dados</h3>
            <ul className='list-disc pl-5 space-y-1'>
              <li>
                O tratamento de dados pessoais segue as disposições da Lei Geral
                de Proteção de Dados (LGPD – Lei nº 13.709/2018).
              </li>
              <li>
                O usuário pode solicitar a exclusão ou exportação de seus dados
                pessoais a qualquer momento.
              </li>
            </ul>
          </div>
          <div>
            <h3 className='font-medium'>8. Alterações nos Termos</h3>
            <p>
              O MedX poderá alterar estes Termos de Uso a qualquer momento,
              mediante publicação na plataforma. O uso contínuo após a alteração
              representa concordância com as novas condições.
            </p>
          </div>
          <div>
            <h3 className='font-medium'>9. Contato</h3>
            <p>Dúvidas podem ser enviadas para: suporte@medx.com.br</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
