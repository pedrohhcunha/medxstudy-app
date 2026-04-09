import { useLayoutEffect, type ReactNode } from 'react';
import { Link } from 'react-router';

import medxLogo from '@/assets/images/medx-vertical.png';
import medxLogoDark from '@/assets/images/medx-vertical-branca.png';
import { paths } from '@/config/paths';
import { cn } from '@/lib/utils';

export type LegalDocId = 'terms' | 'privacy' | 'cookies';

const DOC_LINKS: { id: LegalDocId; label: string; href: string }[] = [
  {
    id: 'terms',
    label: 'Termos de uso',
    href: paths.documents.termsOfUse.getHref(),
  },
  {
    id: 'privacy',
    label: 'Privacidade',
    href: paths.documents.privacyPolicy.getHref(),
  },
  {
    id: 'cookies',
    label: 'Cookies',
    href: paths.documents.cookiePolicy.getHref(),
  },
];

type LegalDocumentLayoutProps = {
  active: LegalDocId;
  eyebrow: string;
  title: string;
  subtitle: string;
  effectiveLabel: string;
  children: ReactNode;
};

export function LegalDocumentLayout({
  active,
  eyebrow,
  title,
  subtitle,
  effectiveLabel,
  children,
}: LegalDocumentLayoutProps) {
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className='min-h-screen bg-background font-sans'>
      <div className='relative z-10 mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14 lg:max-w-4xl'>
        <header className='mb-10 flex flex-col gap-6 sm:mb-14'>
          <div className='flex flex-wrap items-center justify-between gap-4'>
            <Link
              to={paths.home.getHref()}
              className='text-muted-foreground hover:text-foreground text-sm font-medium transition-colors'
            >
              ← Início
            </Link>
            <div className='flex items-center gap-3'>
              <img
                src={medxLogo}
                alt='MedxStudy'
                className='h-10 w-auto dark:hidden sm:h-11'
              />
              <img
                src={medxLogoDark}
                alt='MedxStudy'
                className='hidden h-10 w-auto dark:block sm:h-11'
              />
            </div>
          </div>

          <nav
            aria-label='Documentos legais'
            className='flex flex-wrap gap-2 rounded-xl border border-border bg-card p-1.5'
          >
            {DOC_LINKS.map((item) => (
              <Link
                key={item.id}
                to={item.href}
                className={cn(
                  'rounded-lg px-3.5 py-2 text-sm font-medium transition-colors',
                  active === item.id
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className='space-y-4'>
            <p className='text-primary text-xs font-semibold tracking-wide uppercase'>
              {eyebrow}
            </p>
            <h1 className='text-foreground text-3xl font-bold tracking-tight sm:text-4xl'>
              {title}
            </h1>
            <p className='text-muted-foreground max-w-2xl text-base leading-relaxed sm:text-lg'>
              {subtitle}
            </p>
            <p className='text-muted-foreground inline-flex w-fit items-center gap-2 rounded-full border border-border bg-muted/50 px-4 py-1.5 text-xs font-medium'>
              {effectiveLabel}
            </p>
          </div>
        </header>

        <article className='border-border text-card-foreground rounded-2xl border bg-card p-6 shadow-sm sm:p-10 md:p-12'>
          <div
            className={cn(
              'text-[15px] leading-relaxed text-muted-foreground sm:text-base sm:leading-relaxed',
              'text-justify hyphens-auto',
              '[&_ul]:text-left [&_li]:text-left',
              '[&>section:first-of-type]:mt-12 sm:[&>section:first-of-type]:mt-16',
            )}
          >
            {children}
          </div>
        </article>
      </div>
    </div>
  );
}

export function LegalSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className='mb-10 sm:mb-12'>
      <h2 className='text-foreground mb-6 border-b border-border pb-3 text-xl font-semibold tracking-tight sm:text-2xl'>
        {title}
      </h2>
      <div className='space-y-4'>{children}</div>
    </section>
  );
}

export function LegalSubheading({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  const trimmed = title.trim();
  const bareClause = /^\d+\.\d+\.$/.test(trimmed);
  const withLabel = trimmed.match(/^\d+\.\d+\.\s+(.+)$/);
  const displayTitle = withLabel ? withLabel[1] : bareClause ? null : trimmed;

  if (!displayTitle) {
    return <div className='space-y-3'>{children}</div>;
  }

  return (
    <div className='space-y-3'>
      <h3 className='text-foreground text-base font-semibold sm:text-lg'>
        {displayTitle}
      </h3>
      <div className='space-y-3'>{children}</div>
    </div>
  );
}

export function LegalP({ children }: { children: ReactNode }) {
  return <p className='text-justify hyphens-auto'>{children}</p>;
}

export function LegalUl({ children }: { children: ReactNode }) {
  return <ul className='list-none space-y-2.5 text-left'>{children}</ul>;
}

export function LegalLi({ children }: { children: ReactNode }) {
  return (
    <li className='flex gap-3 text-left'>
      <span
        className='bg-primary mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full'
        aria-hidden
      />
      <span className='min-w-0 flex-1'>{children}</span>
    </li>
  );
}

export function LegalLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target='_blank'
      rel='noopener noreferrer'
      className='text-primary font-medium underline decoration-primary/40 underline-offset-4 transition-colors hover:decoration-primary'
    >
      {children}
    </a>
  );
}

const mailClassName =
  'text-primary font-medium underline decoration-primary/40 underline-offset-4 transition-colors hover:decoration-primary';

export function LegalMail({ address }: { address: string }) {
  return (
    <a href={`mailto:${address}`} className={mailClassName}>
      {address}
    </a>
  );
}
