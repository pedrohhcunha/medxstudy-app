import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { usePwaInstall } from '@/hooks/use-pwa-install';
import {
  Apple01Icon,
  AndroidIcon,
  LaptopIcon,
  Download04Icon,
  CheckmarkCircle02Icon,
  SmartPhone01Icon,
} from 'hugeicons-react';

type Step = {
  label: string;
};

type PlatformCardProps = {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  steps: Step[];
  accentClass: string;
};

function PlatformCard({
  icon,
  title,
  subtitle,
  steps,
  accentClass,
}: PlatformCardProps) {
  return (
    <div className='rounded-xl border bg-card p-4 space-y-3'>
      <div className='flex items-center gap-3'>
        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${accentClass}`}
        >
          {icon}
        </div>
        <div>
          <p className='text-sm font-semibold'>{title}</p>
          <p className='text-xs text-muted-foreground'>{subtitle}</p>
        </div>
      </div>
      <ol className='space-y-2'>
        {steps.map((step, i) => (
          <li key={i} className='flex items-start gap-2.5 text-xs'>
            <span className='mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-[10px]'>
              {i + 1}
            </span>
            <span className='text-muted-foreground leading-relaxed'>
              {step.label}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function PwaSettingsTab() {
  const { isInstallable, isInstalled, promptInstall } = usePwaInstall();

  return (
    <Card className='border shadow-none dark:shadow-sm'>
      <CardHeader className='pb-4'>
        <div className='flex items-center gap-3'>
          <div className='w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center shrink-0'>
            <SmartPhone01Icon className='w-5 h-5 text-primary' />
          </div>
          <div>
            <CardTitle className='text-lg font-semibold'>
              Instalar o App
            </CardTitle>
            <p className='text-sm text-muted-foreground mt-0.5'>
              Adicione o MedX Study à tela inicial do seu dispositivo
            </p>
          </div>
        </div>
      </CardHeader>
      <CardContent className='space-y-5'>
        {/* Install button for Android/Desktop (native prompt) */}
        {isInstalled ? (
          <div className='flex items-center gap-3 rounded-xl border border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/20 px-4 py-3'>
            <CheckmarkCircle02Icon className='size-5 text-green-600 dark:text-green-400 shrink-0' />
            <div>
              <p className='text-sm font-medium text-green-800 dark:text-green-300'>
                App já instalado
              </p>
              <p className='text-xs text-green-700/70 dark:text-green-400/70'>
                O MedX Study está na sua tela inicial.
              </p>
            </div>
          </div>
        ) : isInstallable ? (
          <div className='flex items-center gap-3 rounded-xl border bg-primary/5 px-4 py-3'>
            <div className='flex-1'>
              <p className='text-sm font-medium'>Instalar agora</p>
              <p className='text-xs text-muted-foreground'>
                Seu navegador suporta instalação direta.
              </p>
            </div>
            <Button size='sm' onClick={promptInstall} className='shrink-0'>
              <Download04Icon className='size-4 mr-1.5' />
              Instalar
            </Button>
          </div>
        ) : null}

        {/* Divider with title */}
        <div>
          <p className='text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3'>
            Como instalar por plataforma
          </p>
          <div className='space-y-3'>
            {/* iPhone / iPad */}
            <PlatformCard
              icon={
                <Apple01Icon className='size-5 text-gray-700 dark:text-gray-300' />
              }
              title='iPhone & iPad'
              subtitle='Safari — iOS 16.4+'
              accentClass='bg-gray-100 dark:bg-gray-800'
              steps={[
                { label: 'Abra o MedX Study no Safari.' },
                {
                  label:
                    'Toque no ícone de Compartilhar (retângulo com seta para cima) na barra inferior.',
                },
                {
                  label:
                    'Role a lista e toque em "Adicionar à Tela de Início".',
                },
                {
                  label:
                    'Confirme o nome e toque em "Adicionar" no canto superior direito.',
                },
              ]}
            />

            {/* Android */}
            <PlatformCard
              icon={
                <AndroidIcon className='size-5 text-green-600 dark:text-green-400' />
              }
              title='Android'
              subtitle='Chrome ou Samsung Internet'
              accentClass='bg-green-50 dark:bg-green-900/20'
              steps={[
                { label: 'Abra o MedX Study no Chrome.' },
                {
                  label:
                    'Toque no menu (⋮ três pontos) no canto superior direito.',
                },
                { label: 'Toque em "Adicionar à tela inicial".' },
                { label: 'Confirme tocando em "Adicionar".' },
              ]}
            />

            {/* Desktop */}
            <PlatformCard
              icon={
                <LaptopIcon className='size-5 text-blue-600 dark:text-blue-400' />
              }
              title='Desktop'
              subtitle='Chrome, Edge ou Brave'
              accentClass='bg-blue-50 dark:bg-blue-900/20'
              steps={[
                {
                  label:
                    'No Chrome/Edge, clique no ícone de instalação (⊕) na barra de endereço.',
                },
                {
                  label:
                    'Ou clique no menu (⋮) e selecione "Instalar MedX Study".',
                },
                { label: 'Clique em "Instalar" na janela de confirmação.' },
                {
                  label:
                    'O app abrirá em janela própria e aparecerá no seu desktop.',
                },
              ]}
            />
          </div>
        </div>

        {/* Benefits section */}
        <div className='rounded-xl border bg-muted/30 p-4 space-y-2'>
          <p className='text-xs font-semibold text-muted-foreground uppercase tracking-wider'>
            Vantagens do app instalado
          </p>
          <ul className='space-y-1.5'>
            {[
              'Acesso mais rápido, sem precisar abrir o navegador',
              'Ícone na tela inicial como um app nativo',
              'Funciona em tela cheia, sem barras do browser',
              'Carregamento mais rápido com cache inteligente',
            ].map((benefit) => (
              <li
                key={benefit}
                className='flex items-start gap-2 text-xs text-muted-foreground'
              >
                <CheckmarkCircle02Icon className='size-3.5 text-primary shrink-0 mt-0.5' />
                {benefit}
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
