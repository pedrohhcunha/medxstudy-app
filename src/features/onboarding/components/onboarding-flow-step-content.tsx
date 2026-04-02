import {
  BookOpen01Icon,
  Brain02Icon,
  Calendar03Icon,
  CheckmarkCircle02Icon,
  SparklesIcon,
  UserCircleIcon,
  UserIcon,
  ZapIcon,
  Upload01Icon,
} from 'hugeicons-react';
import type {
  FieldErrors,
  UseFormRegister,
  UseFormSetValue,
  UseFormWatch,
} from 'react-hook-form';

import { Input, Textarea } from '@/components/ui/form';
import { Button } from '@/components/ui/button';

export type OnboardingFormValues = {
  preferredName: string;
  birthDate: string;
  objective: string;
  difficulties: string;
  studyMatrixFile?: File;
  studyMatrixFileUrl?: string;
  studyMatrixFileName?: string;
  studyMatrixFileType?: string;
  studyMatrixFileSize?: number;
  googleCalendarRefreshToken?: string;
};

const featureCards = [
  {
    title: 'DNX - Tutor Inteligente',
    description:
      'Seu tutor pessoal que acompanha sua jornada e responde dúvidas.',
    icon: SparklesIcon,
    tone: 'border-blue-500/40 bg-blue-500/10 text-blue-700 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-300',
  },
  {
    title: 'Modos de Estudo',
    description: 'THINK, TEST e SIM para diferentes formas de aprender.',
    icon: Brain02Icon,
    tone: 'border-violet-500/40 bg-violet-500/10 text-violet-700 dark:border-violet-500/30 dark:bg-violet-500/10 dark:text-violet-300',
  },
  {
    title: 'Notes com IA',
    description: 'Editor inteligente que ajuda a organizar seu conteúdo.',
    icon: BookOpen01Icon,
    tone: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300',
  },
  {
    title: 'Agenda Inteligente',
    description: 'Planejamento automático baseado no seu tempo.',
    icon: Calendar03Icon,
    tone: 'border-orange-500/40 bg-orange-500/10 text-orange-700 dark:border-orange-500/30 dark:bg-orange-500/10 dark:text-orange-300',
  },
  {
    title: 'Genome',
    description: 'Visualize seu histórico e padrões de aprendizado.',
    icon: UserIcon,
    tone: 'border-cyan-500/40 bg-cyan-500/10 text-cyan-700 dark:border-cyan-500/30 dark:bg-cyan-500/10 dark:text-cyan-300',
  },
  {
    title: 'Alta Performance',
    description: 'Recursos avançados para maximizar retenção.',
    icon: ZapIcon,
    tone: 'border-amber-500/40 bg-amber-500/10 text-amber-700 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300',
  },
];

const maskDate = (value: string): string => {
  const digits = value.replace(/\D/g, '').slice(0, 8);
  if (digits.length <= 2) return digits;
  if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
};

export const WelcomeStep = () => {
  return (
    <div className='space-y-5 text-center'>
      <div className='mx-auto flex size-16 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10'>
        <SparklesIcon className='size-7 text-primary' />
      </div>
      <div>
        <h2 className='text-2xl font-semibold tracking-tight text-foreground'>
          Bem-vindo, <span className='text-primary'>Estudante</span>!
        </h2>
        <p className='mx-auto mt-2 max-w-md text-sm text-muted-foreground'>
          Vamos configurar sua conta em poucos minutos para personalizar sua
          experiência.
        </p>
      </div>

      <div className='mx-auto max-w-sm rounded-xl border border-border bg-muted/30 p-4 text-left dark:border-white/10 dark:bg-white/5'>
        <p className='mb-3 text-sm font-medium text-foreground'>
          Leva menos de 3 minutos
        </p>
        <ol className='space-y-2 text-sm text-muted-foreground'>
          <li>1. Conhecer recursos</li>
          <li>2. Seus dados</li>
          <li>3. Objetivos</li>
          <li>4. Integrações</li>
        </ol>
      </div>
    </div>
  );
};

export const FeaturesStep = () => {
  return (
    <div className='space-y-5'>
      <style>{`
        @keyframes feature-border-scan {
          0% { transform: translateX(-120%); opacity: 0; }
          15% { opacity: 1; }
          85% { opacity: 1; }
          100% { transform: translateX(340%); opacity: 0; }
        }
      `}</style>
      <div className='text-center'>
        <h2 className='text-2xl font-semibold tracking-tight text-foreground'>
          Conheça os recursos
        </h2>
        <p className='mt-1 text-sm text-muted-foreground'>
          Ferramentas para transformar seus estudos
        </p>
      </div>

      <div className='grid grid-cols-1 gap-3 md:grid-cols-2'>
        {featureCards.map((feature) => (
          <div
            key={feature.title}
            className={`group relative overflow-hidden rounded-xl border p-3 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_6px_24px_rgba(0,0,0,0.25)] ${feature.tone}`}
          >
            <span className='pointer-events-none absolute left-0 top-0 h-px w-1/3 bg-gradient-to-r from-transparent via-foreground/90 to-transparent opacity-0 group-hover:opacity-100 group-hover:animate-[feature-border-scan_1.25s_linear_infinite]' />
            <feature.icon className='mb-2 size-5 transition-transform duration-300 group-hover:scale-105' />
            <h3 className='text-base font-semibold text-foreground'>
              {feature.title}
            </h3>
            <p className='mt-1 text-xs text-muted-foreground'>
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

type FormStepProps = {
  register: UseFormRegister<OnboardingFormValues>;
  errors: FieldErrors<OnboardingFormValues>;
  setValue: UseFormSetValue<OnboardingFormValues>;
  watch: UseFormWatch<OnboardingFormValues>;
};

export const PersonalInfoStep = ({
  register,
  errors,
  setValue,
}: FormStepProps) => {
  return (
    <div className='space-y-4'>
      <div className='text-center'>
        <div className='mx-auto mb-3 flex size-14 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10'>
          <UserCircleIcon className='size-6 text-primary' />
        </div>
        <h2 className='text-2xl font-semibold tracking-tight text-foreground'>
          Sobre você
        </h2>
        <p className='mt-1 text-sm text-muted-foreground'>
          Como gostaria de ser chamado?
        </p>
      </div>

      <Input
        label='Como prefere ser chamado?'
        placeholder='Estudante'
        error={errors['preferredName'] as any}
        registration={register('preferredName')}
      />

      <Input
        label='Data de nascimento'
        type='text'
        placeholder='dd/mm/yyyy'
        error={errors['birthDate'] as any}
        registration={register('birthDate', {
          onChange: (e) => {
            setValue('birthDate', maskDate(e.target.value), {
              shouldValidate: true,
            });
          },
        })}
      />
    </div>
  );
};

export const ObjectiveStep = ({ register, errors }: FormStepProps) => {
  return (
    <div className='space-y-4'>
      <div>
        <h2 className='text-xl font-semibold tracking-tight text-foreground'>
          Objetivo de estudo
        </h2>
        <p className='mt-1 text-sm text-muted-foreground'>
          Qual seu principal objetivo acadêmico no momento?
        </p>
      </div>

      <Textarea
        label='Seu objetivo'
        placeholder='Ex: Passar na residência...'
        error={errors['objective'] as any}
        registration={register('objective')}
        rows={5}
      />
    </div>
  );
};

export const DifficultiesStep = ({ register, errors }: FormStepProps) => {
  return (
    <div className='space-y-4'>
      <div>
        <h2 className='text-xl font-semibold tracking-tight text-foreground'>
          Dificuldades
        </h2>
        <p className='mt-1 text-sm text-muted-foreground'>
          Quais são seus principais desafios?
        </p>
      </div>

      <Textarea
        label='Suas dificuldades'
        placeholder='Ex: Falta de tempo...'
        error={errors['difficulties'] as any}
        registration={register('difficulties')}
        rows={5}
      />
    </div>
  );
};

export const MatrixStep = ({
  setValue,
  watch,
  errors,
  isUploading = false,
}: FormStepProps & { isUploading?: boolean }) => {
  const selectedFile = watch('studyMatrixFile');
  const uploadedFileName = watch('studyMatrixFileName');

  return (
    <div className='space-y-4'>
      <div>
        <h2 className='text-xl font-semibold tracking-tight text-foreground'>
          Matriz curricular
        </h2>
        <p className='mt-1 text-sm text-muted-foreground'>
          Envie sua matriz curricular em PDF (opcional).
        </p>
      </div>

      <label
        className={`block rounded-xl border border-dashed border-primary/40 bg-primary/5 p-5 text-center transition-colors ${
          isUploading
            ? 'cursor-not-allowed opacity-70'
            : 'cursor-pointer hover:bg-primary/10'
        }`}
      >
        <Upload01Icon className='mx-auto mb-2 size-6 text-primary' />
        <p className='text-sm text-muted-foreground'>
          {isUploading
            ? 'Enviando matriz curricular...'
            : 'Clique para escolher um arquivo PDF'}
        </p>
        <input
          type='file'
          className='hidden'
          accept='.pdf,application/pdf'
          disabled={isUploading}
          onChange={(e) => {
            const file = e.target.files?.[0] || null;
            setValue('studyMatrixFile', file || undefined, {
              shouldValidate: true,
            });
          }}
        />
      </label>

      {selectedFile && (
        <div className='rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs text-emerald-700 dark:border-emerald-500/20 dark:text-emerald-300'>
          Arquivo selecionado: {selectedFile.name}
        </div>
      )}

      {!selectedFile && uploadedFileName && (
        <div className='rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs text-emerald-700 dark:border-emerald-500/20 dark:text-emerald-300'>
          Matriz já enviada: {uploadedFileName}
        </div>
      )}

      {errors['studyMatrixFile'] && (
        <p className='text-xs text-destructive'>
          {String(errors['studyMatrixFile']?.message)}
        </p>
      )}
    </div>
  );
};

export const IntegrationsStep = ({
  onConnect,
  isGoogleConnected,
  isGoogleCalendarEnabled,
}: {
  onConnect: () => Promise<void>;
  isGoogleConnected: boolean;
  isGoogleCalendarEnabled: boolean;
}) => {
  return (
    <div className='space-y-4'>
      <div>
        <h2 className='text-xl font-semibold tracking-tight text-foreground'>
          Integrações
        </h2>
        <p className='mt-1 text-sm text-muted-foreground'>
          Conecte o Google Calendar agora ou finalize sem integração.
        </p>
      </div>

      <div className='rounded-xl border border-border bg-muted/30 p-4 dark:border-white/10 dark:bg-white/5'>
        {isGoogleConnected ? (
          <div className='rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 dark:border-emerald-500/20'>
            <p className='flex items-center gap-2 text-sm font-medium text-emerald-700 dark:text-emerald-300'>
              <CheckmarkCircle02Icon className='size-4' />
              Google Calendar conectado
            </p>
            <p className='mt-1 text-xs text-emerald-700/80 dark:text-emerald-300/80'>
              Perfeito! Sua integração já está ativa e você pode ajustar isso
              depois em Configurações.
            </p>
          </div>
        ) : (
          <>
            <p className='text-sm text-muted-foreground'>
              {isGoogleCalendarEnabled
                ? 'Você poderá conectar ou desconectar integrações depois em Configurações.'
                : 'Integração com Google Calendar em breve. Você poderá ativar essa funcionalidade em Configurações quando estiver disponível.'}
            </p>
            {isGoogleCalendarEnabled && (
              <div className='mt-3 flex flex-wrap gap-2'>
                <Button variant='outline' size='sm' onClick={onConnect}>
                  Conectar Google Calendar
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
