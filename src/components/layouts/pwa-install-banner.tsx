import { usePwaInstall } from '@/hooks/use-pwa-install';
import { Download04Icon, Cancel01Icon } from 'hugeicons-react';
import { useState } from 'react';
import medxIcon from '@/assets/images/medx.png';

const DISMISS_STORAGE_KEY = 'pwa-install-banner-dismissed-at';
const DISMISS_DURATION_MS = 14 * 24 * 60 * 60 * 1000;

export function PwaInstallBanner() {
  const { isInstallable, isInstalled, promptInstall } = usePwaInstall();
  const [dismissed, setDismissed] = useState(() => {
    if (typeof window === 'undefined') return false;

    const dismissedAt = window.localStorage.getItem(DISMISS_STORAGE_KEY);
    if (!dismissedAt) return false;

    const dismissedAtMs = Number(dismissedAt);
    if (Number.isNaN(dismissedAtMs)) {
      window.localStorage.removeItem(DISMISS_STORAGE_KEY);
      return false;
    }

    return Date.now() - dismissedAtMs < DISMISS_DURATION_MS;
  });

  const handleDismiss = () => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(DISMISS_STORAGE_KEY, Date.now().toString());
    }
    setDismissed(true);
  };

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
          onClick={handleDismiss}
          className='shrink-0 text-muted-foreground hover:text-foreground transition-colors'
          aria-label='Fechar'
        >
          <Cancel01Icon className='size-4' />
        </button>
      </div>
    </div>
  );
}
