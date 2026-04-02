import { OnboardStep } from '../api/use-proccess-step';
import { StudyMatrixUpload } from './upload-study-matrix';
import { GoogleCalendarConnectorCard } from './google-calendar-connector-card';
import { env } from '@/config/env';

export const onboardingSteps: Record<
  OnboardStep,
  {
    title: string;
    start: string;
    reply: string;
    placeholder: string;
    customComponent?: React.ComponentType<any>;
  }
> = {
  [OnboardStep.PersonalInfo]: {
    title: 'Informações Pessoais',
    start:
      'Para comecar seu onboarding, como voce gostaria de ser chamado e qual sua data de nascimento?',
    reply:
      'Perfeito — registrado seu nome e data de nascimento. Vamos para a próxima etapa, em qual semestre da faculdade voce esta, qual a faculdade, qual suas dificuldades de estudo e qual seu objetivo de estudo?',
    placeholder: 'Digite seu nome ou data (YYYY-MM-DD)...',
  },
  [OnboardStep.AcademicInfo]: {
    title: 'Acadêmico e Matriz',
    start:
      'Para comecar seu onboarding, qual semestre voce esta, qual a faculdade, qual suas dificuldades de estudo e qual seu objetivo de estudo?',
    reply:
      'Recebi suas informações acadêmicas. Próxima etapa: matriz curricular.',
    placeholder:
      'Envie seu semestre, faculdade, dificuldades de estudo e objetivo de estudo...',
  },
  [OnboardStep.StudyMatrix]: {
    title: 'Matriz Curricular',
    start:
      'Por favor, faça o upload da sua matriz curricular (PDF) ou avance para a próxima etapa.',
    reply:
      'Recebi sua matriz curricular. Próxima etapa: contexto e integrações.',
    customComponent: StudyMatrixUpload,
    placeholder: 'Envie sua matriz curricular (PDF)',
  },
  [OnboardStep.GoogleCalendar]: {
    title: 'Integrações',
    start: env.ENABLE_GOOGLE_CALENDAR
      ? 'Você deseja integrar sua agenda do Google com o MedXStudy?'
      : 'Integração com Google Calendar em breve. Você poderá ativar essa funcionalidade em Configurações quando estiver disponível.',
    reply:
      'Recebi suas informações de integrações. Próxima etapa: contexto. Me conte mais sobre voce',
    customComponent: env.ENABLE_GOOGLE_CALENDAR
      ? GoogleCalendarConnectorCard
      : undefined,
    placeholder: 'Descreva seu contexto / disponibilidade',
  },
  [OnboardStep.Context]: {
    title: 'Contexto',
    start:
      'Por favor, forneça suas informações de contexto, qual sua concentração, preferências, disponibilidade.',
    reply: 'Recebi suas informações de contexto. Próxima etapa: finalizar.',
    placeholder: 'Descreva seu contexto / disponibilidade',
  },
  [OnboardStep.Finalize]: {
    title: 'Finalizar',
    start: 'Onboarding finalizado. Seja bem vindo ao MedXStudy e bons estudos.',
    reply: 'Onboarding finalizado. Seja bem vindo ao MedXStudy e bons estudos.',
    placeholder: 'Seja bem vindo ao MedXStudy e bons estudos.',
  },
};
