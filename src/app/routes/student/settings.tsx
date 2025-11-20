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
            : 'Erro ao excluir conta. Tente novamente.'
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
      <Tabs defaultValue='edit-user' className='w-full'>
        <div className='grid gap-6 md:grid-cols-[280px_auto]'>
          <div className='space-y-3'>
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

              <TabsTrigger
                variant='sidebar'
                value='delete-account'
                className='cursor-pointer'
              >
                <span className='flex items-center gap-2'>
                  <Delete02Icon className='size-4' />
                  Excluir conta
                </span>
              </TabsTrigger>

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
                    <DialogTitle>Confirmar saída</DialogTitle>
                    <DialogDescription>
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
                      variant='default'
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

          <TabsContent value='edit-user' className='mt-0'>
            <div className='w-full flex flex-col gap-6'>
              {!isEditingUser && (
                <ProfileData setIsEditing={setIsEditingUser} />
              )}
              {isEditingUser && <ProfileEdit setIsEditing={setIsEditingUser} />}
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
            <Card>
              <CardHeader className='pb-4'>
                <div className='flex items-center gap-3'>
                  <div className='w-12 h-12 rounded-full bg-blue-50 dark:bg-blue-900/40 flex items-center justify-center shrink-0'>
                    <ViewIcon className='w-6 h-6 text-blue-600 dark:text-blue-300' />
                  </div>
                  <CardTitle className='text-xl font-bold'>Aparência</CardTitle>
                </div>
              </CardHeader>
              <CardContent className='space-y-4'>
                <div className='flex items-center justify-between'>
                  <div className='space-y-0.5'>
                    <p className='text-sm font-medium'>Tema</p>
                    <p className='text-sm text-muted-foreground'>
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

          <TabsContent value='delete-account' className='mt-0'>
            <Card>
              <CardHeader>
                <div className='flex items-start gap-4'>
                  <div className='w-12 h-12 rounded-full bg-red-50 dark:bg-red-900/40 flex items-center justify-center shrink-0'>
                    <Delete02Icon className='w-6 h-6 text-red-600 dark:text-red-300' />
                  </div>
                  <div>
                    <CardTitle className='text-xl font-bold'>
                      Excluir conta
                    </CardTitle>
                    <CardDescription>
                      Exclusão definitiva de dados
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>

              <CardContent>
                <Alert className='border-red-200 dark:border-red-900/30 bg-red-50/50 dark:bg-red-900/5'>
                  <Alert02Icon className='size-5 text-red-600 dark:text-red-400' />
                  <AlertTitle className='text-red-600 dark:text-red-400'>
                    Atenção
                  </AlertTitle>
                  <AlertDescription className='text-muted-foreground'>
                    Todos os seus dados serão permanentemente removidos de
                    nossos servidores e não poderão ser recuperados. Isso inclui
                    seu perfil, histórico de atividades, conversas e todas as
                    informações associadas à sua conta.
                  </AlertDescription>
                </Alert>
              </CardContent>

              <CardFooter className='justify-end pt-2'>
                <Dialog
                  open={isDeleteDialogOpen}
                  onOpenChange={setIsDeleteDialogOpen}
                >
                  <DialogTrigger asChild>
                    <Button variant='destructive' className='w-fit shrink-0'>
                      Excluir conta permanentemente
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Confirmar exclusão da conta</DialogTitle>
                      <DialogDescription>
                        Tem certeza de que deseja excluir sua conta? Esta ação
                        não pode ser desfeita e todos os seus dados serão
                        perdidos permanentemente.
                      </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                      <Button
                        variant='outline'
                        onClick={() => setIsDeleteDialogOpen(false)}
                        disabled={deleteUserMutation.isPending}
                      >
                        Cancelar
                      </Button>
                      <Button
                        variant='destructive'
                        onClick={handleDeleteUser}
                        disabled={deleteUserMutation.isPending}
                      >
                        {deleteUserMutation.isPending
                          ? 'Excluindo...'
                          : 'Excluir conta'}
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </CardFooter>
            </Card>
          </TabsContent>
        </div>
      </Tabs>
    </ContentLayout>
  );
};

export default StudentSettingsRoute;
