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
          borderRadius: '0.75rem',
          padding: '0',
          background: 'transparent',
          width: '320px',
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

  return (
    <div className='w-full bg-popover rounded-xl border border-border overflow-hidden'>
      <div
        className={`relative bg-gradient-to-r ${gradient} px-4 py-6 rounded-t-xl overflow-hidden`}
      >
        <div className='absolute bottom-0 left-0 right-0 h-4 bg-gradient-to-t from-background/20 to-transparent z-10' />

        <div className='absolute left-4 -bottom-8 z-0'>
          <div className='relative'>
            <div className='absolute inset-0 overflow-hidden opacity-30'>
              {React.cloneElement(icon as React.ReactElement<any>, {
                className: 'size-24 animate-fade-in text-toast-icon',
              })}
            </div>
            <div className='opacity-0'>
              {React.cloneElement(icon as React.ReactElement<any>, {
                className: 'size-24',
              })}
            </div>
          </div>
        </div>
      </div>

      <div className='p-4 bg-popover rounded-b-xl'>
        <div className='font-medium text-popover-foreground'>{title}</div>
        {description && (
          <div className='text-sm text-muted-foreground mt-1'>
            {description}
          </div>
        )}
        {action && (
          <button
            onClick={action.onClick}
            className='text-sm font-medium text-primary hover:underline mt-2 block w-fit cursor-pointer'
          >
            {action.label}
          </button>
        )}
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
