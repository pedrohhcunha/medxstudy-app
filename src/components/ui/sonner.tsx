import { useTheme } from 'next-themes';
import {
  Toaster as Sonner,
  type ToasterProps,
  toast as sonnerToast,
} from 'sonner';
import {
  Tick02Icon,
  Alert02Icon,
  Cancel01Icon,
  InformationCircleIcon,
} from 'hugeicons-react';
import * as React from 'react';

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = 'system' } = useTheme();

  return (
    <Sonner
      theme={theme as ToasterProps['theme']}
      className='toaster group'
      style={
        {
          '--normal-bg': 'var(--popover)',
          '--normal-text': 'var(--popover-foreground)',
          '--normal-border': 'var(--border)',
        } as React.CSSProperties
      }
      toastOptions={{
        style: {
          border: 'none',
          borderRadius: '1rem',
          padding: '0',
          background: 'transparent',
          width: '380px',
          boxShadow: 'none',
        },
        className: 'toast',
        descriptionClassName: 'toast-description',
      }}
      {...props}
    />
  );
};

interface BannerToastProps {
  banner?: {
    text: string;
    variant?: 'info' | 'warning' | 'error' | 'success' | 'default';
    icon?: React.ReactElement;
  };
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}

const BannerToast = ({
  banner,
  title,
  description,
  action,
}: BannerToastProps) => {
  const getVariantStyles = (
    variant: 'info' | 'warning' | 'error' | 'success' | 'default' = 'info',
  ) => {
    const variants = {
      info: {
        gradient: 'from-primary to-primary-lighter',
      },
      success: {
        gradient: 'from-success-darker to-success',
      },
      warning: {
        gradient: 'from-alert-darker to-alert',
      },
      error: {
        gradient: 'from-error-lighter to-error',
      },
      default: {
        gradient: 'from-muted to-muted-foreground/20',
      },
    };
    return variants[variant];
  };

  const getDefaultIcon = (
    variant: 'info' | 'warning' | 'error' | 'success' | 'default' = 'info',
  ) => {
    const icons = {
      info: <InformationCircleIcon />,
      success: <Tick02Icon />,
      warning: <Alert02Icon />,
      error: <Cancel01Icon />,
      default: <InformationCircleIcon />,
    };
    return icons[variant];
  };

  const variant = banner?.variant || 'default';
  const { gradient } = getVariantStyles(variant);
  const icon = banner?.icon || getDefaultIcon(variant);

  const getVariantColors = (
    variant: 'info' | 'warning' | 'error' | 'success' | 'default',
  ) => {
    const colors = {
      info: {
        text: 'text-primary',
        gradient: 'from-primary/10 via-primary/5 to-transparent',
        glow: 'shadow-[0_8px_32px_rgba(27,100,211,0.15)]',
      },
      success: {
        text: 'text-success',
        gradient: 'from-success/10 via-success/5 to-transparent',
        glow: 'shadow-[0_8px_32px_rgba(34,197,94,0.15)]',
      },
      warning: {
        text: 'text-alert',
        gradient: 'from-alert/10 via-alert/5 to-transparent',
        glow: 'shadow-[0_8px_32px_rgba(251,191,36,0.15)]',
      },
      error: {
        text: 'text-error',
        gradient: 'from-error/10 via-error/5 to-transparent',
        glow: 'shadow-[0_8px_32px_rgba(239,68,68,0.15)]',
      },
      default: {
        text: 'text-muted-foreground',
        gradient: 'from-muted/10 via-muted/5 to-transparent',
        glow: 'shadow-[0_8px_32px_rgba(0,0,0,0.12)]',
      },
    };
    return colors[variant];
  };

  const variantColors = getVariantColors(variant);

  return (
    <div
      className={`w-full bg-card/90 backdrop-blur-xl rounded-2xl border border-white/10 overflow-hidden ${variantColors.glow} transition-all duration-300 relative`}
    >
      {/* Gradiente de fundo suave */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${variantColors.gradient}`}
      />

      <div className='p-4 flex items-start gap-3 relative z-10'>
        <div className={`${variantColors.text} shrink-0 mt-0.5`}>
          {React.cloneElement(icon as React.ReactElement<any>, {
            className: 'size-5',
          })}
        </div>

        <div className='flex-1 min-w-0'>
          <div className='font-semibold text-foreground text-sm leading-tight'>
            {title}
          </div>
          {description && (
            <div className='text-sm text-muted-foreground mt-1 leading-snug'>
              {description}
            </div>
          )}
          {action && (
            <button
              onClick={action.onClick}
              className={`text-sm font-medium ${variantColors.text} hover:opacity-80 transition-opacity mt-2 block w-fit cursor-pointer`}
            >
              {action.label}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

const toast = {
  ...sonnerToast,
  withBanner: (options: BannerToastProps) => {
    return sonnerToast.custom(() => <BannerToast {...options} />);
  },
  info: (
    title: string,
    options?: {
      description?: string;
      banner?: BannerToastProps['banner'];
      action?: BannerToastProps['action'];
    },
  ) => {
    return toast.withBanner({
      banner: { variant: 'info', text: '', ...options?.banner },
      title,
      description: options?.description,
      action: options?.action,
    });
  },
  success: (
    title: string,
    options?: {
      description?: string;
      banner?: BannerToastProps['banner'];
      action?: BannerToastProps['action'];
    },
  ) => {
    return toast.withBanner({
      banner: { variant: 'success', text: '', ...options?.banner },
      title,
      description: options?.description,
      action: options?.action,
    });
  },
  error: (
    title: string,
    options?: {
      description?: string;
      banner?: BannerToastProps['banner'];
      action?: BannerToastProps['action'];
    },
  ) => {
    return toast.withBanner({
      banner: { variant: 'error', text: '', ...options?.banner },
      title,
      description: options?.description,
      action: options?.action,
    });
  },
  warning: (
    title: string,
    options?: {
      description?: string;
      banner?: BannerToastProps['banner'];
      action?: BannerToastProps['action'];
    },
  ) => {
    return toast.withBanner({
      banner: { variant: 'warning', text: '', ...options?.banner },
      title,
      description: options?.description,
      action: options?.action,
    });
  },
};

export { Toaster, toast, type BannerToastProps };
