import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router';

export default function TermsOfUse() {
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
          <h1 className='text-3xl font-bold mb-2'>TERMOS DE USO — MEDX</h1>
          <p className='text-sm text-muted-foreground'>
            Última atualização: 20 de novembro de 2025
          </p>
        </div>

        <div className='prose prose-lg max-w-none'>
          <p className='text-muted-foreground leading-relaxed mb-8'>
            Seja bem-vindo ao MedX. Estes Termos de Uso estabelecem as condições
            para utilização da plataforma MedX, disponível para estudantes e
            administradores.
          </p>

          <section className='mb-10'>
            <h2 className='text-xl font-semibold mb-4 pb-2'>
              1. ACEITAÇÃO DOS TERMOS
            </h2>
            <p className='text-muted-foreground leading-relaxed'>
              Ao acessar e utilizar a plataforma MedX, você concorda com estes
              Termos de Uso e com a Política de Privacidade. Caso não concorde,
              deve interromper o uso imediatamente.
            </p>
          </section>

          <section className='mb-10'>
            <h2 className='text-xl font-semibold mb-4 pb-2'>2. DEFINIÇÕES</h2>
            <ul className='list-disc pl-6 space-y-2 text-muted-foreground'>
              <li>
                <strong className='text-foreground'>Estudante</strong>: pessoa
                física que utiliza a plataforma para acessar conteúdo
                educacional e interagir com assistentes de IA.
              </li>
              <li>
                <strong className='text-foreground'>Administrador</strong>:
                responsável pela gestão da plataforma e moderação do uso.
              </li>
            </ul>
          </section>

          <section className='mb-10'>
            <h2 className='text-xl font-semibold mb-4 pb-2'>
              3. CADASTRO E CONTA
            </h2>
            <ul className='list-disc pl-6 space-y-2 text-muted-foreground'>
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
          </section>

          <section className='mb-10'>
            <h2 className='text-xl font-semibold mb-4 pb-2'>
              4. USO DA PLATAFORMA
            </h2>
            <p className='text-muted-foreground mb-4'>
              O MedX oferece uma plataforma educacional com assistentes de IA
              para auxiliar estudantes em seus estudos.
            </p>
            <p className='text-muted-foreground mb-2'>É proibido:</p>
            <ul className='list-disc pl-6 space-y-2 text-muted-foreground'>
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
          </section>

          <section className='mb-10'>
            <h2 className='text-xl font-semibold mb-4 pb-2'>
              5. ASSINATURAS E PAGAMENTOS
            </h2>
            <ul className='list-disc pl-6 space-y-2 text-muted-foreground'>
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
          </section>

          <section className='mb-10'>
            <h2 className='text-xl font-semibold mb-4 pb-2'>
              6. RESPONSABILIDADES
            </h2>
            <ul className='list-disc pl-6 space-y-2 text-muted-foreground'>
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
          </section>

          <section className='mb-10'>
            <h2 className='text-xl font-semibold mb-4 pb-2'>
              7. PRIVACIDADE E PROTEÇÃO DE DADOS
            </h2>
            <ul className='list-disc pl-6 space-y-2 text-muted-foreground'>
              <li>
                O tratamento de dados pessoais segue as disposições da Lei Geral
                de Proteção de Dados (LGPD – Lei nº 13.709/2018).
              </li>
              <li>
                O usuário pode solicitar a exclusão ou exportação de seus dados
                pessoais a qualquer momento.
              </li>
            </ul>
          </section>

          <section className='mb-10'>
            <h2 className='text-xl font-semibold mb-4 pb-2'>
              8. ALTERAÇÕES NOS TERMOS
            </h2>
            <p className='text-muted-foreground leading-relaxed'>
              O MedX poderá alterar estes Termos de Uso a qualquer momento,
              mediante publicação na plataforma. O uso contínuo após a alteração
              representa concordância com as novas condições.
            </p>
          </section>

          <section className='mb-12'>
            <h2 className='text-xl font-semibold mb-4 pb-2'>9. CONTATO</h2>
            <p className='text-muted-foreground leading-relaxed'>
              Dúvidas podem ser enviadas para: suporte@medx.com.br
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
