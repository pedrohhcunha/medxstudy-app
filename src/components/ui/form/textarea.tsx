import * as React from 'react';
import { type UseFormRegisterReturn } from 'react-hook-form';

import { cn } from '@/lib/utils';

import {
  FieldWrapper,
  type FieldWrapperPassThroughProps,
} from './field-wrapper';

export type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> &
  FieldWrapperPassThroughProps & {
    className?: string;
    registration: Partial<UseFormRegisterReturn>;
    /**
     * When true the textarea will automatically resize vertically to fit content.
     * Default: false
     */
    autoResize?: boolean;
  };

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, registration, ...props }, ref) => {
    const internalRef = React.useRef<HTMLTextAreaElement | null>(null);

    const setRefs = (el: HTMLTextAreaElement | null) => {
      internalRef.current = el;

      if (typeof ref === 'function') {
        try {
          ref(el);
        } catch {}
      } else if (ref && typeof ref === 'object') {
        (ref as React.MutableRefObject<HTMLTextAreaElement | null>).current =
          el;
      }

      if (registration && registration.ref) {
        const regRef = registration.ref as
          | ((instance: HTMLTextAreaElement | null) => void)
          | React.MutableRefObject<HTMLTextAreaElement | null>;
        if (typeof regRef === 'function') {
          try {
            regRef(el);
          } catch {}
        } else if (typeof regRef === 'object') {
          try {
            regRef.current = el;
          } catch {}
        }
      }
    };

    const autoResize = !!props.autoResize;

    const handleInput = (e: React.FormEvent<HTMLTextAreaElement>) => {
      if (autoResize) {
        const ta = e.currentTarget as HTMLTextAreaElement;
        ta.style.height = 'auto';
        ta.style.height = `${ta.scrollHeight}px`;
      }

      if (props.onInput) {
        (
          props.onInput as React.EventHandler<
            React.SyntheticEvent<HTMLTextAreaElement>
          >
        )(e);
      }
    };

    React.useEffect(() => {
      if (autoResize && internalRef.current) {
        const ta = internalRef.current;
        ta.style.height = 'auto';
        ta.style.height = `${ta.scrollHeight}px`;
      }
    }, []);

    return (
      <FieldWrapper label={label} error={error}>
        <textarea
          className={cn(
            'file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground flex w-full min-w-0 rounded-xl border px-4 py-3 text-base outline-none disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50',
            'bg-transparent dark:bg-white/5 dark:backdrop-blur-[20px]',
            'border-input dark:border-white/10',
            'shadow-none dark:shadow-[0px_1px_0px_0px_rgba(0,0,0,0.05),0px_4px_4px_0px_rgba(0,0,0,0.05),0px_10px_10px_0px_rgba(0,0,0,0.1)]',
            'transition-all duration-200',
            'hover:border-border dark:hover:border-white/20 hover:bg-transparent dark:hover:bg-white/10',
            'focus:border-primary/50 focus:bg-transparent dark:focus:bg-white/10 focus:shadow-none dark:focus:shadow-[0px_1px_0px_0px_rgba(0,0,0,0.05),0px_4px_4px_0px_rgba(0,0,0,0.05),0px_10px_10px_0px_rgba(0,0,0,0.1),0_0_0_3px_rgba(27,100,211,0.1)]',
            'aria-invalid:border-destructive/50 aria-invalid:bg-transparent dark:aria-invalid:bg-destructive/5',
            'text-foreground dark:text-white',
            className,
          )}
          ref={setRefs}
          onInput={handleInput}
          {...registration}
          {...props}
        />
      </FieldWrapper>
    );
  },
);
Textarea.displayName = 'Textarea';

export { Textarea };
