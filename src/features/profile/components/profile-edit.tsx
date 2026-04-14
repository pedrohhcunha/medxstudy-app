import { Tick02Icon, Cancel01Icon } from 'hugeicons-react';
import { toast } from '@/components/ui/sonner';

import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Form,
  Input,
  ImageInput,
  Select,
  MaskedInput,
  Textarea,
  Label,
} from '@/components/ui/form';

import { useUser } from '@/lib/auth';
import { getInitials } from '@/lib/utils';
import { phoneMask } from '@/lib/masks';
import { useQueryClient } from '@tanstack/react-query';
import { StudentSemester } from '@/types/api';

import {
  useUpdateProfile,
  updateProfileInputSchema,
} from '@/features/auth/api/update-profile';
import {
  useUpdateStudent,
  updateStudentInputSchema,
} from '@/features/student/api/update-student';
import { z } from 'zod';
import { useState } from 'react';
import { StudyMatrixUpload } from '@/features/onboarding/components/upload-study-matrix';
import { useUploadDocument } from '@/features/documents/hooks/use-upload-document';
import axios from 'axios';

interface ProfileEditProps {
  setIsEditing: (value: boolean) => void;
}

const combinedSchema = updateProfileInputSchema
  .merge(
    updateStudentInputSchema.pick({
      phone: true,
      university: true,
      preferredName: true,
      birthDate: true,
      semester: true,
    }),
  )
  .merge(
    z.object({
      study: z
        .object({
          difficulties: z.string().optional(),
          objective: z.string().optional(),
        })
        .optional(),
    }),
  );

export const ProfileEdit = ({ setIsEditing }: ProfileEditProps) => {
  const { data: user } = useUser();
  const student = user?.studentId;
  const queryClient = useQueryClient();
  const [studyMatrixFile, setStudyMatrixFile] = useState<File | null>(null);
  const { mutateAsync: uploadDocument, isPending: isUploadingMatrix } =
    useUploadDocument();

  const [studyMatrixDocumentId, setStudyMatrixDocumentId] = useState<
    string | undefined
  >();
  const [removedMatrix, setRemovedMatrix] = useState(false);
  const getUploadErrorMessage = (error: unknown) => {
    if (axios.isAxiosError(error)) {
      if (!error.response) {
        return 'Falha de rede durante o envio. Verifique sua conexao e tente novamente.';
      }

      const message = error.response.data?.message;
      if (Array.isArray(message)) {
        return message.join(' ');
      }

      if (typeof message === 'string') {
        return message;
      }
    }

    return 'Nao foi possivel enviar a matriz curricular.';
  };

  const handleUploadMatrix = async () => {
    if (studyMatrixFile) {
      try {
        const result = await uploadDocument({
          file: studyMatrixFile,
          title: 'Matriz Curricular',
          tags: ['study-matrix'],
        });
        setStudyMatrixDocumentId(result._id);
        setRemovedMatrix(false);
        toast.success('Sucesso!', {
          description: 'Matriz curricular enviada com sucesso!',
        });
        return result;
      } catch (error) {
        toast.error('Erro!', {
          description: getUploadErrorMessage(error),
        });
        return;
      }
    }
  };

  const updateProfileMutation = useUpdateProfile({
    mutationConfig: {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ['authenticated-user'],
        });
      },
    },
  });

  const updateStudentMutation = useUpdateStudent({
    mutationConfig: {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ['authenticated-user'],
        });
      },
    },
  });

  const handleSubmit = async (data: z.infer<typeof combinedSchema>) => {
    try {
      // Atualizar perfil
      await updateProfileMutation.mutateAsync({
        data: {
          fullName: data.fullName,
          avatarUrl: data.avatarUrl,
        },
      });

      // Atualizar dados do estudante se existir
      if (student) {
        await updateStudentMutation.mutateAsync({
          data: {
            fullName: data.fullName,
            phone: data.phone,
            university: data.university,
            preferredName: data.preferredName,
            birthDate: data.birthDate,
            semester: data.semester,
            study: data.study,
            studyMatrixDocumentId: removedMatrix ? null : studyMatrixDocumentId,
          },
        });
      }

      toast.success('Sucesso!', {
        description: 'Perfil atualizado com sucesso',
      });
      setIsEditing(false);
    } catch (error) {
      toast.error('Erro ao atualizar perfil');
    }
  };

  const isLoading =
    updateProfileMutation.isPending || updateStudentMutation.isPending;

  const semesterOptions = Object.values(StudentSemester).map((semester) => ({
    label: `${semester} semestre`,
    value: semester,
  }));

  const studyMatrixFileName =
    !removedMatrix &&
    student?.studyMatrixDocumentId &&
    typeof student.studyMatrixDocumentId === 'object'
      ? student.studyMatrixDocumentId.fileName
      : undefined;

  console.log('studyMatrixDocumentId:', student?.studyMatrixDocumentId);

  return (
    <Card className='w-full border shadow-none dark:shadow-sm'>
      <CardHeader className='pb-6'>
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-3'>
            <Avatar className='w-11 h-11 ring-2 ring-primary/10'>
              <AvatarImage src={user?.avatarUrl} />
              <AvatarFallback className='bg-primary/10 text-primary font-semibold'>
                {user?.fullName ? getInitials(user.fullName) : ''}
              </AvatarFallback>
            </Avatar>
            <div>
              <h3 className='text-lg font-semibold'>Editar Perfil</h3>
              <p className='text-xs text-muted-foreground'>
                Atualize suas informações
              </p>
            </div>
          </div>
          <div className='flex items-center gap-2'>
            <Button
              variant='ghost'
              size='sm'
              type='button'
              onClick={() => setIsEditing(false)}
              disabled={isLoading}
              className='h-9'
              leftIcon={<Cancel01Icon className='size-4' />}
            >
              Cancelar
            </Button>
            <Button
              variant='primary'
              size='sm'
              form='update-profile-combined'
              type='submit'
              isLoading={isLoading}
              className='h-9'
              leftIcon={<Tick02Icon className='size-4' />}
            >
              Salvar
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className='pb-6'>
        <Form
          id='update-profile-combined'
          onSubmit={handleSubmit}
          options={{
            defaultValues: {
              fullName: user?.fullName ?? '',
              avatarUrl: user?.avatarUrl ?? '',
              phone: student?.phone ?? '',
              university: student?.university ?? '',
              preferredName: student?.preferredName ?? '',
              birthDate: student?.birthDate
                ? new Date(student.birthDate).toISOString().slice(0, 10)
                : '',
              semester: student?.semester,
              study: {
                difficulties: student?.study?.difficulties ?? '',
                objective: student?.study?.objective ?? '',
              },
            },
          }}
          schema={combinedSchema}
        >
          {({ register, formState, watch, setValue, control }) => {
            const avatarUrl = watch('avatarUrl');

            return (
              <div className='space-y-6'>
                <ImageInput
                  label='Foto de perfil'
                  error={formState.errors['avatarUrl']}
                  value={avatarUrl}
                  onChange={(url) => setValue('avatarUrl', url || '')}
                />

                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
                  <Input
                    label='Nome completo'
                    error={formState.errors['fullName']}
                    registration={register('fullName')}
                    className='md:col-span-2 lg:col-span-3'
                  />

                  {student && (
                    <>
                      <MaskedInput
                        label='Telefone'
                        name='phone'
                        control={control}
                        mask={phoneMask}
                        error={formState.errors['phone']}
                        placeholder='(99) 99999-9999'
                      />
                      <Input
                        label='Universidade'
                        error={formState.errors['university']}
                        registration={register('university')}
                      />

                      <Input
                        label='Como prefere ser chamado'
                        error={formState.errors['preferredName']}
                        registration={register('preferredName')}
                      />

                      <Input
                        label='Data de nascimento'
                        type='date'
                        error={formState.errors['birthDate']}
                        registration={register('birthDate')}
                      />

                      <Select
                        label='Semestre'
                        error={formState.errors['semester']}
                        registration={register('semester')}
                        options={semesterOptions}
                        placeholder='Selecione o semestre'
                      />
                    </>
                  )}
                </div>

                {student && (
                  <div className='mt-4 space-y-3'>
                    <h4 className='text-sm font-medium'>
                      Informações de estudo
                    </h4>
                    <div className='grid grid-cols-1 gap-4'>
                      <Textarea
                        label='Objetivo acadêmico'
                        error={formState.errors.study?.objective}
                        registration={register('study.objective')}
                        autoResize
                      />
                      <Textarea
                        label='Dificuldades'
                        error={formState.errors.study?.difficulties}
                        registration={register('study.difficulties')}
                        autoResize
                      />
                      <div>
                        <Label>Matriz curricular</Label>
                        <div className='mt-1'>
                          <StudyMatrixUpload
                            handleFileChange={setStudyMatrixFile}
                            handleConfirm={handleUploadMatrix}
                            isSaving={isUploadingMatrix}
                            variant='edit'
                            initialFileName={studyMatrixFileName}
                            onRemove={() => {
                              setStudyMatrixFile(null);
                              setStudyMatrixDocumentId(undefined);
                              setRemovedMatrix(true);
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          }}
        </Form>
      </CardContent>
    </Card>
  );
};
