import * as React from 'react';
import { useSearchParams } from 'react-router';
import {
  ArrowLeft01Icon,
  ArrowRight01Icon,
  MoreHorizontalIcon,
  ArrowRightDoubleIcon,
  ArrowLeftDoubleIcon,
} from 'hugeicons-react';

import { type ButtonProps, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

import { Link } from '../link';

const Pagination = ({ className, ...props }: React.ComponentProps<'nav'>) => (
  <nav
    role='navigation'
    aria-label='pagination'
    className={cn('mx-auto flex w-full justify-center', className)}
    {...props}
  />
);
Pagination.displayName = 'Pagination';

const PaginationContent = React.forwardRef<
  HTMLUListElement,
  React.ComponentProps<'ul'>
>(({ className, ...props }, ref) => (
  <ul
    ref={ref}
    className={cn('flex flex-row items-center gap-1', className)}
    {...props}
  />
));
PaginationContent.displayName = 'PaginationContent';

const PaginationItem = React.forwardRef<
  HTMLLIElement,
  React.ComponentProps<'li'>
>(({ className, ...props }, ref) => (
  <li ref={ref} className={cn('', className)} {...props} />
));
PaginationItem.displayName = 'PaginationItem';

type PaginationLinkProps = {
  isActive?: boolean;
} & Pick<ButtonProps, 'size'> &
  React.ComponentProps<'a'>;

const PaginationLink = ({
  className,
  isActive,
  size = 'icon',
  children,
  href,
  ...props
}: PaginationLinkProps) => (
  <Link
    to={href as string}
    aria-current={isActive ? 'page' : undefined}
    className={cn(
      buttonVariants({
        variant: isActive ? 'secondary' : 'ghost',
        size,
      }),
      className,
    )}
    {...props}
  >
    {children}
  </Link>
);
PaginationLink.displayName = 'PaginationLink';

const PaginationPrevious = ({
  className,
  ...props
}: React.ComponentProps<typeof PaginationLink>) => (
  <PaginationLink
    aria-label='Go to previous page'
    size='default'
    className={cn('gap-1 pl-2.5', className)}
    {...props}
  >
    <ArrowLeft01Icon className='size-4' />
    <span>Anterior</span>
  </PaginationLink>
);
PaginationPrevious.displayName = 'PaginationPrevious';

const PaginationNext = ({
  className,
  ...props
}: React.ComponentProps<typeof PaginationLink>) => (
  <PaginationLink
    aria-label='Go to next page'
    size='default'
    className={cn('gap-1 pr-2.5', className)}
    {...props}
  >
    <span>Próximo</span>
    <ArrowRight01Icon className='size-4' />
  </PaginationLink>
);
PaginationNext.displayName = 'PaginationNext';

const PaginationEllipsis = ({
  className,
  ...props
}: React.ComponentProps<'span'>) => (
  <span
    aria-hidden
    className={cn('flex h-9 w-9 items-center justify-center', className)}
    {...props}
  >
    <MoreHorizontalIcon className='size-4' />
    <span className='sr-only'>More pages</span>
  </span>
);
PaginationEllipsis.displayName = 'PaginationEllipsis';

export {
  Pagination,
  PaginationContent,
  PaginationLink,
  PaginationItem,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
};

export type TablePaginationProps = {
  totalPages: number;
  currentPage: number;
  rootUrl: string;
  totalItems?: number;
  itemsPerPage?: number;
  onItemsPerPageChange?: (value: number) => void;
  createHref?: (page: number) => string;
};

export const TablePagination = ({
  totalPages,
  currentPage,
  rootUrl,
  totalItems,
  itemsPerPage = 10,
  onItemsPerPageChange,
  createHref: createHrefProp,
}: TablePaginationProps) => {
  const [searchParams] = useSearchParams();

  const createHref = (page: number, limit?: number) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', page.toString());
    if (limit !== undefined) {
      params.set('limit', limit.toString());
    }
    const queryString = params.toString();
    return rootUrl ? `${rootUrl}?${queryString}` : `?${queryString}`;
  };

  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems || 0);

  return (
    <div className='grid grid-cols-1 md:grid-cols-3 gap-4 py-6 px-2 items-center'>
      {/* Informações (esquerda) */}
      <div className='flex justify-center md:justify-start'>
        {totalItems && (
          <div className='text-sm text-muted-foreground'>
            Exibindo{' '}
            <span className='font-medium text-foreground'>{startItem}</span> a{' '}
            <span className='font-medium text-foreground'>{endItem}</span> de{' '}
            <span className='font-medium text-foreground'>{totalItems}</span>{' '}
            resultados
          </div>
        )}
      </div>

      {/* Controles de navegação (centro) */}
      <div className='flex justify-center'>
        <Pagination>
          <PaginationContent>
            {/* Primeira página */}
            <PaginationItem>
              <Link
                to={createHref(1)}
                aria-label='Ir para primeira página'
                className={cn(
                  buttonVariants({
                    variant: 'ghost',
                    size: 'default',
                  }),
                  'h-9 px-3 gap-1',
                  currentPage === 1 && 'pointer-events-none opacity-50',
                )}
              >
                <ArrowLeftDoubleIcon className='size-4' />
              </Link>
            </PaginationItem>

            {/* Página anterior */}
            <PaginationItem>
              <Link
                to={createHref(Math.max(1, currentPage - 1))}
                aria-label='Ir para página anterior'
                className={cn(
                  buttonVariants({
                    variant: 'ghost',
                    size: 'icon',
                  }),
                  'h-9 w-9',
                  currentPage === 1 && 'pointer-events-none opacity-50',
                )}
              >
                <ArrowLeft01Icon className='size-4' />
              </Link>
            </PaginationItem>

            {/* Páginas numeradas */}
            {currentPage > 2 && (
              <>
                <PaginationItem>
                  <PaginationLink
                    href={createHref(1)}
                    size='icon'
                    className='h-9 w-9'
                  >
                    1
                  </PaginationLink>
                </PaginationItem>
                {currentPage > 3 && (
                  <PaginationItem>
                    <PaginationEllipsis />
                  </PaginationItem>
                )}
              </>
            )}

            {currentPage > 1 && (
              <PaginationItem>
                <PaginationLink
                  href={createHref(currentPage - 1)}
                  size='icon'
                  className='h-9 w-9'
                >
                  {currentPage - 1}
                </PaginationLink>
              </PaginationItem>
            )}

            <PaginationItem>
              <PaginationLink
                href={createHref(currentPage)}
                isActive
                size='icon'
                className='h-9 w-9 bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground'
              >
                {currentPage}
              </PaginationLink>
            </PaginationItem>

            {currentPage < totalPages && (
              <PaginationItem>
                <PaginationLink
                  href={createHref(currentPage + 1)}
                  size='icon'
                  className='h-9 w-9'
                >
                  {currentPage + 1}
                </PaginationLink>
              </PaginationItem>
            )}

            {currentPage < totalPages - 1 && (
              <>
                {currentPage < totalPages - 2 && (
                  <PaginationItem>
                    <PaginationEllipsis />
                  </PaginationItem>
                )}
                <PaginationItem>
                  <PaginationLink
                    href={createHref(totalPages)}
                    size='icon'
                    className='h-9 w-9'
                  >
                    {totalPages}
                  </PaginationLink>
                </PaginationItem>
              </>
            )}

            {/* Próxima página */}
            <PaginationItem>
              <Link
                to={createHref(Math.min(totalPages, currentPage + 1))}
                aria-label='Ir para próxima página'
                className={cn(
                  buttonVariants({
                    variant: 'ghost',
                    size: 'icon',
                  }),
                  'h-9 w-9',
                  currentPage === totalPages &&
                    'pointer-events-none opacity-50',
                )}
              >
                <ArrowRight01Icon className='size-4' />
              </Link>
            </PaginationItem>

            {/* Última página */}
            <PaginationItem>
              <Link
                to={createHref(totalPages)}
                aria-label='Ir para última página'
                className={cn(
                  buttonVariants({
                    variant: 'ghost',
                    size: 'default',
                  }),
                  'h-9 px-3 gap-1',
                  currentPage === totalPages &&
                    'pointer-events-none opacity-50',
                )}
              >
                <ArrowRightDoubleIcon className='size-4' />
              </Link>
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>

      {/* Seletor de itens por página (direita) */}
      <div className='flex justify-center md:justify-end'>
        {onItemsPerPageChange && (
          <div className='flex items-center gap-2'>
            <span className='text-sm text-muted-foreground whitespace-nowrap'>
              Itens por página:
            </span>
            <Select
              value={itemsPerPage.toString()}
              onValueChange={(value) => onItemsPerPageChange(Number(value))}
            >
              <SelectTrigger className='h-9 w-20'>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='5'>5</SelectItem>
                <SelectItem value='10'>10</SelectItem>
                <SelectItem value='20'>20</SelectItem>
                <SelectItem value='50'>50</SelectItem>
                <SelectItem value='100'>100</SelectItem>
              </SelectContent>
            </Select>
          </div>
        )}
      </div>
    </div>
  );
};
