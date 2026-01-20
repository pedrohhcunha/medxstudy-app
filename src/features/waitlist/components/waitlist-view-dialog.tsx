import { GradientDialog } from '@/components/ui/dialog/gradient-dialog';
import { formatDate, formatPhone } from '@/lib/utils';
import {
  UserIcon,
  Mail01Icon,
  SmartPhone01Icon,
  Building02Icon,
  Calendar01Icon,
  BookmarkAdd01Icon,
  MessageQuestionIcon,
} from 'hugeicons-react';

import type { Waitlist } from '../types';

type WaitlistViewDialogProps = {
  waitlist: Waitlist | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function WaitlistViewDialog({
  waitlist,
  open,
  onOpenChange,
}: WaitlistViewDialogProps) {
  if (!waitlist) return null;

  const {
    fullName,
    email,
    whatsapp,
    university,
    currentPeriod,
    biggestChallenge,
    createdAt,
  } = waitlist;

  return (
    <GradientDialog
      open={open}
      onOpenChange={onOpenChange}
      title='Detalhes da Inscrição'
      trigger={<></>}
    >
      <div className='space-y-4'>
        {/* Header com nome e email */}
        <div className='pb-4 border-b'>
          <h2 className='text-lg font-semibold truncate'>{fullName}</h2>
          <div className='flex items-center gap-2 text-sm text-muted-foreground mt-1'>
            <Mail01Icon className='size-4' />
            <a
              href={`mailto:${email}`}
              className='text-primary hover:underline truncate'
            >
              {email}
            </a>
          </div>
        </div>

        {/* Informações Pessoais */}
        <div className='space-y-3'>
          <div className='flex items-center gap-2'>
            <UserIcon className='size-4 text-muted-foreground' />
            <h3 className='text-sm font-semibold'>Informações Pessoais</h3>
          </div>

          <div className='flex items-center gap-3 pl-6'>
            <SmartPhone01Icon className='size-4 text-muted-foreground' />
            <div className='flex-1 flex justify-between items-center'>
              <span className='text-sm text-muted-foreground'>WhatsApp</span>
              <a
                href={`https://wa.me/${whatsapp.replace(/\D/g, '')}`}
                target='_blank'
                rel='noopener noreferrer'
                className='text-sm font-medium text-primary hover:underline'
              >
                {formatPhone(whatsapp)}
              </a>
            </div>
          </div>

          <div className='flex items-center gap-3 pl-6'>
            <Calendar01Icon className='size-4 text-muted-foreground' />
            <div className='flex-1 flex justify-between items-center'>
              <span className='text-sm text-muted-foreground'>
                Data de Inscrição
              </span>
              <span className='text-sm font-medium'>
                {formatDate(createdAt)}
              </span>
            </div>
          </div>
        </div>

        {/* Informações Acadêmicas */}
        <div className='space-y-3 mt-5'>
          <div className='flex items-center gap-2'>
            <Building02Icon className='size-4 text-muted-foreground' />
            <h3 className='text-sm font-semibold'>Informações Acadêmicas</h3>
          </div>

          <div className='flex items-center gap-3 pl-6'>
            <Building02Icon className='size-4 text-muted-foreground' />
            <div className='flex-1 flex justify-between items-center'>
              <span className='text-sm text-muted-foreground'>Universidade</span>
              <span className='text-sm font-medium'>{university}</span>
            </div>
          </div>

          <div className='flex items-center gap-3 pl-6'>
            <BookmarkAdd01Icon className='size-4 text-muted-foreground' />
            <div className='flex-1 flex justify-between items-center'>
              <span className='text-sm text-muted-foreground'>Período Atual</span>
              <span className='text-sm font-medium'>{currentPeriod}</span>
            </div>
          </div>
        </div>

        {/* Maior Desafio */}
        {biggestChallenge && (
          <div className='space-y-3 mt-5 pt-4 border-t'>
            <div className='flex items-center gap-2'>
              <MessageQuestionIcon className='size-4 text-muted-foreground' />
              <h3 className='text-sm font-semibold'>Maior Desafio</h3>
            </div>
            <p className='text-sm text-muted-foreground leading-relaxed pl-6'>
              {biggestChallenge}
            </p>
          </div>
        )}
      </div>
    </GradientDialog>
  );
}
