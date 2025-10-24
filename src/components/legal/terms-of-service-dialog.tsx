import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { GradientDialog } from '@/components/ui/dialog/gradient-dialog';
import { ScrollArea } from '@/components/ui/scroll-area';

type TermsOfServiceDialogProps = {
  children: React.ReactElement;
};

export const TermsOfServiceDialog = ({
  children,
}: TermsOfServiceDialogProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <GradientDialog
      title='Termos de Uso'
      trigger={children}
      open={isOpen}
      onOpenChange={setIsOpen}
      footer={
        <div className='flex justify-end'>
          <Button onClick={() => setIsOpen(false)}>Fechar</Button>
        </div>
      }
    >
      <ScrollArea className='h-[400px] pr-4'>
        <div className='space-y-6 text-sm text-muted-foreground'>
          <div>
            <h3 className='text-lg font-semibold text-foreground mb-3'>
              1. Aceitação dos Termos
            </h3>
            <p>
              Ao acessar e usar a plataforma MedX, você concorda em cumprir e
              estar vinculado a estes Termos de Uso. Se você não concordar com
              qualquer parte destes termos, não deve usar nossos serviços.
            </p>
          </div>

          <div>
            <h3 className='text-lg font-semibold text-foreground mb-3'>
              2. Descrição do Serviço
            </h3>
            <p>
              O MedX é uma plataforma educacional especializada em medicina,
              oferecendo cursos, materiais de estudo, avaliações e ferramentas
              de aprendizado para estudantes de medicina. Nosso objetivo é
              apoiar o desenvolvimento acadêmico e profissional na área médica.
            </p>
          </div>

          <div>
            <h3 className='text-lg font-semibold text-foreground mb-3'>
              3. Conta de Usuário
            </h3>
            <p>
              Para acessar certos recursos, você deve criar uma conta fornecendo
              informações precisas e atualizadas. Você é responsável por manter
              a confidencialidade de sua conta e senha, e por todas as
              atividades que ocorrem sob sua conta.
            </p>
          </div>

          <div>
            <h3 className='text-lg font-semibold text-foreground mb-3'>
              4. Uso Aceitável
            </h3>
            <p>
              Você concorda em usar a plataforma apenas para fins educacionais
              legítimos. É proibido usar nossos serviços para atividades
              ilegais, violar direitos de propriedade intelectual, ou interferir
              no funcionamento da plataforma.
            </p>
          </div>

          <div>
            <h3 className='text-lg font-semibold text-foreground mb-3'>
              5. Propriedade Intelectual
            </h3>
            <p>
              Todo o conteúdo da plataforma, incluindo textos, gráficos,
              logotipos, imagens e software, é propriedade do MedX ou de seus
              licenciadores e está protegido por leis de direitos autorais e
              outras leis de propriedade intelectual.
            </p>
          </div>

          <div>
            <h3 className='text-lg font-semibold text-foreground mb-3'>
              6. Limitação de Responsabilidade
            </h3>
            <p>
              O MedX não será responsável por danos diretos, indiretos,
              incidentais ou consequenciais resultantes do uso ou incapacidade
              de usar nossos serviços. Nossa responsabilidade total não excederá
              o valor pago por você pelos serviços.
            </p>
          </div>

          <div>
            <h3 className='text-lg font-semibold text-foreground mb-3'>
              7. Modificações dos Termos
            </h3>
            <p>
              Reservamo-nos o direito de modificar estes termos a qualquer
              momento. As alterações entrarão em vigor imediatamente após a
              publicação. Seu uso continuado da plataforma constitui aceitação
              dos termos modificados.
            </p>
          </div>

          <div>
            <h3 className='text-lg font-semibold text-foreground mb-3'>
              8. Rescisão
            </h3>
            <p>
              Podemos suspender ou encerrar sua conta a qualquer momento, com ou
              sem aviso prévio, por violação destes termos ou por qualquer outro
              motivo a nosso critério.
            </p>
          </div>

          <div className='pt-4 border-t'>
            <p className='text-xs text-muted-foreground'>
              Última atualização: {new Date().toLocaleDateString('pt-BR')}
            </p>
          </div>
        </div>
      </ScrollArea>
    </GradientDialog>
  );
};
