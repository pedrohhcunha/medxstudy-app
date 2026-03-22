import { usePwaInstall } from '@/hooks/use-pwa-install';
import { Download04Icon, Cancel01Icon } from 'hugeicons-react';
import { useState } from 'react';
import medxIcon from '@/assets/images/medx.png';

export function PwaInstallBanner() {
  const { isInstallable, isInstalled, promptInstall } = usePwaInstall();
  const [dismissed, setDismissed] = useState(false);

  if (!isInstallable || isInstalled || dismissed) return null;

  return (
    <div className='fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-md'>
      <div className='flex items-center gap-3 rounded-2xl border bg-background/95 backdrop-blur shadow-lg px-4 py-3'>
        <img
          src={medxIcon}
          alt='MedX Study'
          className='h-7 w-auto shrink-0 object-contain max-w-[80px]'
        />
        <div className='flex-1 min-w-0'>
          <p className='text-sm font-semibold leading-tight'>MedX Study</p>
          <p className='text-xs text-muted-foreground truncate'>
            Adicione à tela inicial para acesso rápido
          </p>
        </div>
        <button
          type='button'
          onClick={promptInstall}
          className='shrink-0 inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90'
        >
          <Download04Icon className='size-3.5' />
          Instalar
        </button>
        <button
          type='button'
          onClick={() => setDismissed(true)}
          className='shrink-0 text-muted-foreground hover:text-foreground transition-colors'
          aria-label='Fechar'
        >
          <Cancel01Icon className='size-4' />
        </button>
      </div>
    </div>
  );
}
