import { ContentLayout } from '@/components/layouts';
import { ThemeSelect } from '@/components/theme/theme-select';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { paths } from '@/config/paths';
import {
  ProfileChangePassword,
  ProfileData,
  ProfileEdit,
} from '@/features/profile';
import { GoogleCalendarIntegration } from '@/features/schedule/components/google-calendar-integration';
// import { MemoriesList } from '@/features/student/components/memories-list';
import { SubscriptionManagement } from '@/features/subscriptions/components';
import { PwaSettingsTab } from '@/features/profile/components/pwa-settings-tab';
import { useLogout, useUser } from '@/lib/auth';
import { tokenStorage } from '@/lib/token';
import { useQueryClient } from '@tanstack/react-query';
import {
  Alert02Icon,
  ArrowLeft01Icon,
  // Brain02Icon,
  BrowserIcon,
  CreditCardIcon,
  Delete02Icon,
  DocumentValidationIcon,
  LinkSquare02Icon,
  LockKeyIcon,
  Logout01Icon,
  PuzzleIcon,
  SquareLock02Icon,
  UserIcon,
  ViewIcon,
  SmartPhone01Icon,
} from 'hugeicons-react';
import { useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router';
import { UserStatus } from '@/types/api';
import { useAccountClosureStudent } from '@/features/student/api/close-account-student';
import { toast } from '@/components/ui/sonner';

const STUDENT_SETTINGS_TABS = [
  'edit-user',
  'password',
  'appearance',
  'memories',
  'integrations',
  'plan',
  'app',
] as const;

type StudentSettingsTab = (typeof STUDENT_SETTINGS_TABS)[number];

const StudentSettingsRoute = () => {
  const { data: user, isLoading } = useUser();
  const [searchParams, setSearchParams] = useSearchParams();
  const [isEditingProfile, setIsEditingProfile] = useState<boolean>(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState<boolean>(false);
  const [isLogoutDialogOpen, setIsLogoutDialogOpen] = useState<boolean>(false);
  const [deleteEmailInput, setDeleteEmailInput] = useState<string>('');
  const [deleteConfirmInput, setDeleteConfirmInput] = useState<string>('');
  const { studentId } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const isOnboardingUser = user?.status === UserStatus.ONBOARDING_STARTED;
  const availableTabs: StudentSettingsTab[] = isOnboardingUser
    ? ['password', 'appearance', 'plan']
    : [...STUDENT_SETTINGS_TABS];
  const requestedTab = searchParams.get('tab');
  const activeTab = STUDENT_SETTINGS_TABS.includes(
    requestedTab as StudentSettingsTab,
  )
    ? (requestedTab as StudentSettingsTab)
    : availableTabs[0];

  const normalizedActiveTab = availableTabs.includes(activeTab)
    ? activeTab
    : availableTabs[0];

  const logout = useLogout({
    onSuccess: () => {
      tokenStorage.removeToken();
      queryClient.setQueryData(['authenticated-user'], null);
      queryClient.clear();
      navigate(paths.auth.login.getHref(), { replace: true });
    },
  });

  const accountClosureStudentMutation = useAccountClosureStudent({
    mutationConfig: {
      onSuccess: () => {
        toast.success('Sucesso!', {
          description: 'Solicitação de exclusão enviada com sucesso.',
        });
        setIsDeleteDialogOpen(false);
        logout.mutate({});
      },
      onError: () => {
        toast.error('Erro!', {
          description: 'Não foi possível enviar a solicitação de exclusão.',
        });
      },
    },
  });

  const handleAccountClosureStudent = () => {
    accountClosureStudentMutation.mutate(undefined);
  };

  const handleLogout = () => {
    logout.mutate({});
    setIsLogoutDialogOpen(false);
  };

  if (isLoading) {
    return (
      <div className='flex min-h-80 items-center justify-center'>
        <Spinner size='lg' />
      </div>
    );
  }

  return (
    <ContentLayout
      title='Configurações'
      rightContent={
        isOnboardingUser && studentId ? (
          <div className='flex items-center gap-2 rounded-lg border border-primary/30 bg-primary/10 px-2 py-1.5'>
            <span className='hidden text-xs font-medium text-primary/90 sm:inline'>
              Continue seu cadastro
            </span>
            <Button
              variant='primary'
              size='sm'
              leftIcon={<ArrowLeft01Icon className='size-4' />}
              onClick={() => navigate(paths.student.home.getHref(studentId))}
            >
              Voltar ao onboarding
            </Button>
          </div>
        ) : undefined
      }
    >
      <div className='p-4'>
        <Tabs
          value={normalizedActiveTab}
          onValueChange={(value) => {
            const nextParams = new URLSearchParams(searchParams);
            nextParams.set('tab', value);
            setSearchParams(nextParams, { replace: true });
          }}
          className='w-full'
        >
          <div className='grid gap-6 md:grid-cols-[280px_1fr]'>
            <div className='space-y-2'>
              <TabsList variant='sidebar'>
                {!isOnboardingUser && (
                  <TabsTrigger
                    value='edit-user'
                    variant='sidebar'
                    className='cursor-pointer'
                  >
                    <span className='flex items-center gap-2'>
                      <UserIcon className='size-4' />
                      Perfil
                    </span>
                  </TabsTrigger>
                )}

                <TabsTrigger
                  value='password'
                  variant='sidebar'
                  className='cursor-pointer'
                >
                  <span className='flex items-center gap-2'>
                    <LockKeyIcon className='size-4' />
                    Alterar senha
                  </span>
                </TabsTrigger>

                <TabsTrigger
                  value='appearance'
                  variant='sidebar'
                  className='cursor-pointer'
                >
                  <span className='flex items-center gap-2'>
                    <ViewIcon className='size-4' />
                    Aparência
                  </span>
                </TabsTrigger>
                {/* <TabsTrigger
                  value='memories'
                  variant='sidebar'
                  className='cursor-pointer'
                >
                  <span className='flex items-center gap-2'>
                    <Brain02Icon className='size-4' />
                    Memórias
                  </span>
                </TabsTrigger> */}

                {!isOnboardingUser && (
                  <TabsTrigger
                    value='integrations'
                    variant='sidebar'
                    className='cursor-pointer'
                  >
                    <span className='flex items-center gap-2'>
                      <PuzzleIcon className='size-4' />
                      Integrações
                    </span>
                  </TabsTrigger>
                )}

                <TabsTrigger
                  value='plan'
                  variant='sidebar'
                  className='cursor-pointer'
                >
                  <span className='flex items-center gap-2'>
                    <CreditCardIcon className='size-4' />
                    Gerenciar assinatura
                  </span>
                </TabsTrigger>

                <TabsTrigger
                  value='app'
                  variant='sidebar'
                  className='cursor-pointer'
                >
                  <span className='flex items-center gap-2'>
                    <SmartPhone01Icon className='size-4' />
                    Instalar App
                  </span>
                </TabsTrigger>

                <Link
                  to={paths.documents.termsOfUse.getHref()}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='text-foreground/80 hover:bg-muted inline-flex items-center justify-between rounded-lg px-3 py-3 text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-50 cursor-pointer w-full [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:size-4'
                >
                  <span className='flex items-center gap-2'>
                    <DocumentValidationIcon className='size-4' />
                    Termos de uso
                  </span>
                  <LinkSquare02Icon className='size-4 opacity-60' />
                </Link>

                <Link
                  to={paths.documents.privacyPolicy.getHref()}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='text-foreground/80 hover:bg-muted inline-flex items-center justify-between rounded-lg px-3 py-3 text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-50 cursor-pointer w-full [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:size-4'
                >
                  <span className='flex items-center gap-2'>
                    <SquareLock02Icon className='size-4' />
                    Políticas de Privacidade
                  </span>
                  <LinkSquare02Icon className='size-4 opacity-60' />
                </Link>

                <Link
                  to={paths.documents.cookiePolicy.getHref()}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='text-foreground/80 hover:bg-muted inline-flex items-center justify-between rounded-lg px-3 py-3 text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-50 cursor-pointer w-full [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:size-4'
                >
                  <span className='flex items-center gap-2'>
                    <BrowserIcon className='size-4' />
                    Política de cookies
                  </span>
                  <LinkSquare02Icon className='size-4 opacity-60' />
                </Link>

                <button
                  type='button'
                  onClick={() => setIsDeleteDialogOpen(true)}
                  className='text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 inline-flex items-center justify-between rounded-lg px-3 py-3 text-sm font-medium transition-colors cursor-pointer w-full [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:size-4'
                >
                  <span className='flex items-center gap-2'>
                    <Delete02Icon className='size-4' />
                    Excluir conta
                  </span>
                </button>

                <Dialog
                  open={isLogoutDialogOpen}
                  onOpenChange={setIsLogoutDialogOpen}
                >
                  <DialogTrigger asChild>
                    <button
                      type='button'
                      className='text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 inline-flex items-center justify-between rounded-lg px-3 py-3 text-sm font-medium transition-colors cursor-pointer w-full [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:size-4'
                    >
                      <span className='flex items-center gap-2'>
                        <Logout01Icon className='size-4' />
                        Sair
                      </span>
                    </button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <div className='flex items-center gap-3 mb-2'>
                        <div className='w-11 h-11 rounded-xl bg-red-50 dark:bg-red-900/20 flex items-center justify-center shrink-0'>
                          <Alert02Icon className='w-5 h-5 text-red-600 dark:text-red-400' />
                        </div>
                        <DialogTitle className='text-lg'>
                          Confirmar saída
                        </DialogTitle>
                      </div>
                      <DialogDescription className='text-sm'>
                        Tem certeza de que deseja sair da sua conta? Você
                        precisará fazer login novamente para acessar o sistema.
                      </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                      <Button
                        variant='secondary'
                        onClick={() => setIsLogoutDialogOpen(false)}
                        disabled={logout.isPending}
                      >
                        Cancelar
                      </Button>
                      <Button
                        variant='destructive'
                        onClick={handleLogout}
                        disabled={logout.isPending}
                      >
                        {logout.isPending ? 'Saindo...' : 'Sair'}
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </TabsList>
            </div>

            <div>
              {!isOnboardingUser && (
                <TabsContent value='edit-user' className='mt-0'>
                  {!isEditingProfile && (
                    <ProfileData setIsEditing={setIsEditingProfile} />
                  )}
                  {isEditingProfile && (
                    <ProfileEdit setIsEditing={setIsEditingProfile} />
                  )}
                </TabsContent>
              )}

              <TabsContent value='password' className='mt-0'>
                <div className='flex flex-col items-center gap-6'>
                  <ProfileChangePassword />
                </div>
              </TabsContent>

              <TabsContent value='appearance' className='mt-0'>
                <Card className='border shadow-none dark:shadow-sm'>
                  <CardHeader className='pb-6'>
                    <div className='flex items-center gap-3'>
                      <div className='w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center shrink-0'>
                        <ViewIcon className='w-5 h-5 text-primary' />
                      </div>
                      <div>
                        <CardTitle className='text-lg font-semibold'>
                          Aparência
                        </CardTitle>
                        <p className='text-sm text-muted-foreground mt-0.5'>
                          Personalize a interface
                        </p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className='flex items-center justify-between p-4 rounded-lg bg-muted/30 border'>
                      <div className='space-y-1'>
                        <p className='text-sm font-medium'>Tema</p>
                        <p className='text-xs text-muted-foreground'>
                          Escolha o tema de sua preferência
                        </p>
                      </div>
                      <ThemeSelect />
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* <TabsContent value='memories' className='mt-0'>
                <Card className='border shadow-none dark:shadow-sm'>
                  <CardHeader className='pb-6'>
                    <div className='flex items-center gap-3'>
                      <div className='w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center shrink-0'>
                        <Brain02Icon className='w-5 h-5 text-primary' />
                      </div>
                      <div>
                        <CardTitle className='text-lg font-semibold'>
                          Memórias
                        </CardTitle>
                        <p className='text-sm text-muted-foreground mt-0.5'>
                          Visualize suas memórias salvas pelo genome
                        </p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <MemoriesList />
                  </CardContent>
                </Card>
              </TabsContent> */}

              {!isOnboardingUser && (
                <TabsContent value='integrations' className='mt-0'>
                  <Card className='border shadow-none dark:shadow-sm'>
                    <CardHeader className='pb-6'>
                      <div className='flex items-center gap-3'>
                        <div className='w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center shrink-0'>
                          <PuzzleIcon className='w-5 h-5 text-primary' />
                        </div>
                        <div>
                          <CardTitle className='text-lg font-semibold'>
                            Integrações
                          </CardTitle>
                          <p className='text-sm text-muted-foreground mt-0.5'>
                            Gerencie suas integrações com serviços externos
                          </p>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <GoogleCalendarIntegration studentId={user?._id} />
                    </CardContent>
                  </Card>
                </TabsContent>
              )}

              <TabsContent value='plan' className='mt-0'>
                <SubscriptionManagement user={user} />
              </TabsContent>

              <TabsContent value='app' className='mt-0'>
                <PwaSettingsTab />
              </TabsContent>
            </div>
          </div>
        </Tabs>

        {/* Delete Account Dialog */}
        <Dialog
          open={isDeleteDialogOpen}
          onOpenChange={(open) => {
            setIsDeleteDialogOpen(open);
            if (!open) {
              setDeleteEmailInput('');
              setDeleteConfirmInput('');
            }
          }}
        >
          <DialogContent>
            <DialogHeader>
              <div className='flex items-center gap-3 mb-2'>
                <div className='w-11 h-11 rounded-xl bg-red-50 dark:bg-red-900/20 flex items-center justify-center shrink-0'>
                  <Alert02Icon className='w-5 h-5 text-red-600 dark:text-red-400' />
                </div>
                <DialogTitle className='text-lg'>
                  Confirmar exclusão da conta
                </DialogTitle>
              </div>
              <DialogDescription className='text-sm'>
                Esta ação não pode ser desfeita. Todos os seus dados serão
                perdidos permanentemente.
              </DialogDescription>
            </DialogHeader>

            <div className='space-y-4 py-4'>
              <div className='space-y-2'>
                <Label htmlFor='delete-email' className='text-sm font-medium'>
                  Digite seu email para confirmar
                </Label>
                <Input
                  id='delete-email'
                  type='email'
                  placeholder={user?.email}
                  value={deleteEmailInput}
                  onChange={(e) => setDeleteEmailInput(e.target.value)}
                  className='border-red-200 focus-visible:ring-red-500'
                />
              </div>

              <div className='space-y-2'>
                <Label htmlFor='delete-confirm' className='text-sm font-medium'>
                  Digite "delete my account" para confirmar
                </Label>
                <Input
                  id='delete-confirm'
                  type='text'
                  placeholder='delete my account'
                  value={deleteConfirmInput}
                  onChange={(e) => setDeleteConfirmInput(e.target.value)}
                  className='border-red-200 focus-visible:ring-red-500'
                />
              </div>
            </div>

            <DialogFooter>
              <Button
                variant='secondary'
                onClick={() => {
                  setIsDeleteDialogOpen(false);
                  setDeleteEmailInput('');
                  setDeleteConfirmInput('');
                }}
                disabled={accountClosureStudentMutation.isPending}
              >
                Cancelar
              </Button>
              <Button
                variant='destructive'
                onClick={handleAccountClosureStudent}
                disabled={
                  accountClosureStudentMutation.isPending ||
                  deleteEmailInput !== user?.email ||
                  deleteConfirmInput !== 'delete my account'
                }
              >
                {accountClosureStudentMutation.isPending
                  ? 'Excluindo...'
                  : 'Excluir conta'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </ContentLayout>
  );
};

export default StudentSettingsRoute;
