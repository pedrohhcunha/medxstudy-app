import { ContentLayout } from '@/components/layouts';
import { ThemeSelect } from '@/components/theme/theme-select';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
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
import { StudentProfileData } from '@/features/student/components/student-profile-data';
import { StudentProfileEdit } from '@/features/student/components/student-profile-edit';
import { SubscriptionManagement } from '@/features/subscriptions/components';
import { useDeleteUser } from '@/features/users/api/delete-user';
import { useLogout, useUser } from '@/lib/auth';
import { useQueryClient } from '@tanstack/react-query';
import {
  Alert02Icon,
  ArrowRight01Icon,
  CreditCardIcon,
  Delete02Icon,
  DocumentValidationIcon,
  LockKeyIcon,
  Logout01Icon,
  SquareLock02Icon,
  UserIcon,
  ViewIcon,
} from 'hugeicons-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { toast } from 'sonner';

const StudentSettingsRoute = () => {
  const { data: user, isLoading } = useUser();
  const [isEditingUser, setIsEditingUser] = useState<boolean>(false);
  const [isEditingStudent, setIsEditingStudent] = useState<boolean>(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState<boolean>(false);
  const [isLogoutDialogOpen, setIsLogoutDialogOpen] = useState<boolean>(false);
  const [deleteEmailInput, setDeleteEmailInput] = useState<string>('');
  const [deleteConfirmInput, setDeleteConfirmInput] = useState<string>('');
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const logout = useLogout({
    onSuccess: () => {
      queryClient.clear();
      navigate(paths.auth.login.getHref());
    },
  });

  const deleteUserMutation = useDeleteUser({
    mutationConfig: {
      onSuccess: () => {
        toast.success('Conta excluída com sucesso');
        setIsDeleteDialogOpen(false);
        logout.mutate({});
      },
      onError: (error) => {
        toast.error(
          error instanceof Error
            ? error.message
            : 'Erro ao excluir conta. Tente novamente.',
        );
      },
    },
  });

  const handleDeleteUser = () => {
    if (!user?._id) return;
    deleteUserMutation.mutate({ userId: user._id });
  };

  const handleLogout = () => {
    logout.mutate({});
    setIsLogoutDialogOpen(false);
  };

  if (isLoading) {
    return (
      <div className='flex min-h-[320px] items-center justify-center'>
        <Spinner size='lg' />
      </div>
    );
  }

  return (
    <ContentLayout title='Configurações'>
      <div className='p-4'>
        <Tabs defaultValue='edit-user' className='w-full'>
          <div className='grid gap-6 md:grid-cols-[240px_1fr]'>
            <div className='space-y-2'>
              <TabsList variant='sidebar'>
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

                <Link
                  to={paths.documents.termsOfUse.getHref()}
                  className='text-foreground/80 hover:bg-muted inline-flex items-center justify-between rounded-lg px-3 py-3 text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-50 cursor-pointer w-full [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:size-4'
                >
                  <span className='flex items-center gap-2'>
                    <DocumentValidationIcon className='size-4' />
                    Termos de uso
                  </span>
                  <ArrowRight01Icon className='size-4' />
                </Link>

                <Link
                  to={paths.documents.privacyPolicy.getHref()}
                  className='text-foreground/80 hover:bg-muted inline-flex items-center justify-between rounded-lg px-3 py-3 text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-50 cursor-pointer w-full [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:size-4'
                >
                  <span className='flex items-center gap-2'>
                    <SquareLock02Icon className='size-4' />
                    Políticas de Privacidade
                  </span>
                  <ArrowRight01Icon className='size-4' />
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
                      className='text-foreground/80 hover:bg-muted data-[state=active]:bg-primary data-[state=active]:text-primary-foreground inline-flex items-center justify-between rounded-lg px-3 py-3 text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-50 cursor-pointer w-full [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:size-4'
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
                        variant='outline'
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
              <TabsContent value='edit-user' className='mt-0'>
                <div className='w-full flex flex-col gap-6'>
                  {!isEditingUser && (
                    <ProfileData setIsEditing={setIsEditingUser} />
                  )}
                  {isEditingUser && (
                    <ProfileEdit setIsEditing={setIsEditingUser} />
                  )}
                  {!isEditingStudent && (
                    <StudentProfileData setIsEditing={setIsEditingStudent} />
                  )}
                  {isEditingStudent && (
                    <StudentProfileEdit setIsEditing={setIsEditingStudent} />
                  )}
                </div>
              </TabsContent>

              <TabsContent value='password' className='mt-0'>
                <div className='flex flex-col items-center gap-6'>
                  <ProfileChangePassword />
                </div>
              </TabsContent>

              <TabsContent value='appearance' className='mt-0'>
                <Card className='border shadow-sm'>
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

              <TabsContent value='plan' className='mt-0'>
                <SubscriptionManagement user={user} />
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
                variant='outline'
                onClick={() => {
                  setIsDeleteDialogOpen(false);
                  setDeleteEmailInput('');
                  setDeleteConfirmInput('');
                }}
                disabled={deleteUserMutation.isPending}
              >
                Cancelar
              </Button>
              <Button
                variant='destructive'
                onClick={handleDeleteUser}
                disabled={
                  deleteUserMutation.isPending ||
                  deleteEmailInput !== user?.email ||
                  deleteConfirmInput !== 'delete my account'
                }
              >
                {deleteUserMutation.isPending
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
