import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
} from '@/components/ui/drawer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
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
import { useDrawerDirection } from '@/hooks/use-drawer-direction';

import type { Waitlist } from '../types';

type WaitlistViewDrawerProps = {
  waitlist: Waitlist | null;
  isOpen: boolean;
  onClose: () => void;
};

export function WaitlistViewDrawer({
  waitlist,
  isOpen,
  onClose,
}: WaitlistViewDrawerProps) {
  const drawerSide = useDrawerDirection() === 'right' ? 'right' : 'bottom';

  if (!waitlist) return null;

  const {
    fullName,
    email,
    whatsapp,
    university,
    currentPeriod,
    biggestChallenge,
    createdAt,
    _id,
  } = waitlist;

  return (
    <Drawer open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DrawerContent side={drawerSide} className='h-full flex flex-col'>
        <DrawerHeader className='border-b border-border space-y-1'>
          <DrawerTitle>Detalhes da Inscrição</DrawerTitle>
          <DrawerDescription className='pb-2'>
            Informações completas do candidato da lista de espera
          </DrawerDescription>
        </DrawerHeader>

        <div className='flex-1 overflow-y-auto p-2 space-y-4'>
          <Card>
            <CardContent>
                <div>
                    <h2 className='text-2xl font-bold text-foreground'>
                        {fullName}
                    </h2>
                    <div className='flex items-center'>
                    <Mail01Icon className='size-4 text-muted-foreground' />
                    <span className='text-muted-foreground pl-1.5'>{email}</span>
                    </div>
                </div>
            </CardContent>
          </Card>

            <Card>
              <CardHeader>
                <CardTitle className='flex items-center gap-2'>
                  <UserIcon className='size-5' />
                  Informações Pessoais
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className='space-y-3'>
                  <div>
                    <p className='text-sm text-muted-foreground'>Nome Completo</p>
                    <div className='flex items-center gap-2 mt-1'>
                      <UserIcon className='size-4 text-muted-foreground' />
                      <span>{fullName}</span>
                    </div>
                  </div>

                  <div>
                    <p className='text-sm text-muted-foreground'>E-mail</p>
                    <div className='flex items-center gap-2 mt-1'>
                      <Mail01Icon className='size-4 text-muted-foreground' />
                      <a
                        href={`mailto:${email}`}
                        className='text-primary hover:underline'
                      >
                        {email}
                      </a>
                    </div>
                  </div>

                  <div>
                    <p className='text-sm text-muted-foreground'>WhatsApp</p>
                    <div className='flex items-center gap-2 mt-1'>
                      <SmartPhone01Icon className='size-4 text-muted-foreground' />
                      <a
                        href={`https://wa.me/${whatsapp.replace(/\D/g, '')}`}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='text-primary hover:underline'
                      >
                        {formatPhone(whatsapp)}
                      </a>
                    </div>
                  </div>

                <div>
                  <p className='text-sm text-muted-foreground'>
                    Data de Inscrição
                  </p>
                  <div className='flex items-center gap-2 mt-1'>
                    <Calendar01Icon className='size-4 text-muted-foreground' />
                    <span>{formatDate(createdAt)}</span>
                  </div>
                </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className='flex items-center gap-2'>
                  <Building02Icon className='size-5' />
                  Informações Acadêmicas
                </CardTitle>
              </CardHeader>
              <CardContent className='space-y-4'>
                <div className='space-y-3'>
                  <div>
                    <p className='text-sm text-muted-foreground'>Universidade</p>
                    <div className='flex items-center gap-2 mt-1'>
                      <Building02Icon className='size-4 text-muted-foreground' />
                      <span>{university}</span>
                    </div>
                  </div>

                  <div>
                    <p className='text-sm text-muted-foreground'>Período Atual</p>
                    <div className='flex items-center gap-2 mt-1'>
                      <BookmarkAdd01Icon className='size-4 text-muted-foreground' />
                      <span>{currentPeriod}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {biggestChallenge && (
              <Card>
                <CardHeader>
                  <CardTitle className='flex items-center gap-2'>
                    <MessageQuestionIcon className='size-5' />
                    Maior Desafio
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className='text-sm text-muted-foreground leading-relaxed'>
                    {biggestChallenge}
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
      </DrawerContent>
    </Drawer>
  );
}
