import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { GradientDialog } from '@/components/ui/dialog/gradient-dialog';
import { ScrollArea } from '@/components/ui/scroll-area';

type PrivacyPolicyDialogProps = {
  children: React.ReactElement;
};

export const PrivacyPolicyDialog = ({ children }: PrivacyPolicyDialogProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <GradientDialog
      title='Política de Privacidade'
      trigger={children}
      open={isOpen}
      onOpenChange={setIsOpen}
      footer={
        <div className='flex justify-end'>
          <Button type='button' onClick={() => setIsOpen(false)}>
            Fechar
          </Button>
        </div>
      }
    >
      <ScrollArea className='h-[400px] pr-4'>
        <div className='space-y-6 text-sm text-muted-foreground'>
          <div>
            <h3 className='text-lg font-semibold text-foreground mb-3'>
              1. Informações que Coletamos
            </h3>
            <p>
              Coletamos informações que você nos fornece diretamente, como
              quando você cria uma conta, preenche formulários ou se comunica
              conosco. Isso pode incluir seu nome, endereço de e-mail,
              informações acadêmicas e outras informações que você escolhe
              fornecer.
            </p>
          </div>

          <div>
            <h3 className='text-lg font-semibold text-foreground mb-3'>
              2. Como Usamos suas Informações
            </h3>
            <p>
              Utilizamos suas informações para fornecer, manter e melhorar
              nossos serviços educacionais, processar transações, enviar
              comunicações importantes e personalizar sua experiência de
              aprendizado em medicina.
            </p>
          </div>

          <div>
            <h3 className='text-lg font-semibold text-foreground mb-3'>
              3. Compartilhamento de Informações
            </h3>
            <p>
              Não vendemos, alugamos ou compartilhamos suas informações pessoais
              com terceiros, exceto quando necessário para fornecer nossos
              serviços ou quando exigido por lei. Podemos compartilhar
              informações com provedores de serviços confiáveis que nos ajudam a
              operar nossa plataforma.
            </p>
          </div>

          <div>
            <h3 className='text-lg font-semibold text-foreground mb-3'>
              4. Segurança dos Dados
            </h3>
            <p>
              Implementamos medidas de segurança técnicas e organizacionais
              apropriadas para proteger suas informações contra acesso não
              autorizado, alteração, divulgação ou destruição. Isso inclui
              criptografia, controles de acesso e monitoramento regular de
              segurança.
            </p>
          </div>

          <div>
            <h3 className='text-lg font-semibold text-foreground mb-3'>
              5. Seus Direitos
            </h3>
            <p>
              Você tem o direito de acessar, corrigir, atualizar ou solicitar a
              exclusão de suas informações pessoais. Também pode optar por não
              receber comunicações de marketing e retirar seu consentimento a
              qualquer momento.
            </p>
          </div>

          <div>
            <h3 className='text-lg font-semibold text-foreground mb-3'>
              6. Alterações nesta Política
            </h3>
            <p>
              Podemos atualizar esta Política de Privacidade periodicamente.
              Notificaremos sobre mudanças significativas através de e-mail ou
              aviso em nossa plataforma. O uso continuado de nossos serviços
              após as alterações constitui aceitação da nova política.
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
