import { ContentLayout } from '@/components/layouts';
import { OnboardingLoadingLayout } from '@/components/layouts/onboarding-loading';
import { OnboardingFinishLayout } from '@/components/layouts/onboarding-finish';
import { useState, useEffect, useRef } from 'react';
import {
  OnboardStep,
  useProcessMessage,
} from '@/features/onboarding/api/use-proccess-step';
import { useOnboarding } from '@/features/onboarding/api/use-onboarding';
import { ChatBar } from '@/features/chats/components/chat-interface/chat-bar';
import { useUploadStudyMatrix } from '@/features/onboarding/api/use-upload-study-matrix';
import { onboardingSteps } from '@/features/onboarding/components/onboarding-steps';
import { useNavigate } from 'react-router';
import { paths } from '@/config/paths';
import { useUser } from '@/lib/auth';
import { env } from '@/config/env';

export enum MessageRole {
  User = 'user',
  Assistant = 'assistant',
  System = 'system',
}

type Message = {
  id: string;
  role: MessageRole;
  text?: string;
  step: OnboardStep;
};

const stepMap = env.ENABLE_GOOGLE_CALENDAR
  ? [
      OnboardStep.PersonalInfo,
      OnboardStep.AcademicInfo,
      OnboardStep.StudyMatrix,
      OnboardStep.GoogleCalendar,
      OnboardStep.Context,
      OnboardStep.Finalize,
    ]
  : [
      OnboardStep.PersonalInfo,
      OnboardStep.AcademicInfo,
      OnboardStep.StudyMatrix,
      OnboardStep.Context,
      OnboardStep.Finalize,
    ];

const generateMessageId = () => {
  return `m-${Math.random().toString(36).substring(2, 15)}`;
};

export default function StudentOnboardingRoute() {
  const navigate = useNavigate();
  const { data: user } = useUser();
  const [curriculumFile, setCurriculumFile] = useState<File | null>(null);
  const [isSaving] = useState(false);
  const [currentStep, setCurrentStep] = useState<OnboardStep>(
    OnboardStep.PersonalInfo,
  );

  const [messages, setMessages] = useState<Message[]>([]);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const { mutateAsync: proccessStep, isPending: isProcessing } =
    useProcessMessage();
  const { mutateAsync: uploadStudyMatrix } = useUploadStudyMatrix();
  const { data, isLoading, refetch } = useOnboarding();

  useEffect(() => {
    if (!data) return;
    const backendStep = data?.step ?? OnboardStep.PersonalInfo;
    const normalizedBackendStep =
      !env.ENABLE_GOOGLE_CALENDAR && backendStep === OnboardStep.GoogleCalendar
        ? OnboardStep.Context
        : backendStep;

    setCurrentStep(normalizedBackendStep);

    if (messages.length === 0) {
      setMessages([
        {
          id: generateMessageId(),
          role: MessageRole.Assistant,
          text: onboardingSteps[normalizedBackendStep ?? currentStep].start,
          step: normalizedBackendStep,
        },
      ]);
    }
  }, [data]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const nextStep = async () => {
    refetch();

    const stepIndex = stepMap.indexOf(currentStep);
    const currentIndex = stepIndex === -1 ? 0 : stepIndex;
    setCurrentStep(
      stepMap[Math.min(currentIndex + 1, stepMap.length - 1)] as OnboardStep,
    );
  };

  const pushMessage = (msg: Message) => {
    setMessages((m) => [...m, msg]);
  };

  const handleUserSend = async (text?: string) => {
    const value = text;
    if (!value) return;

    const userMsg = {
      id: generateMessageId(),
      role: MessageRole.User,
      text: value,
      step: currentStep,
    };

    pushMessage(userMsg);

    const allMessages = [...messages, userMsg]
      .filter((m) => m.step === currentStep)
      .map((m) => `${m.role}: ${m.text}`)
      .join('\n');

    const result = await proccessStep({
      message: allMessages,
      step: currentStep,
    });

    if (result.payload) {
      pushMessage({
        id: generateMessageId(),
        role: MessageRole.Assistant,
        text: onboardingSteps[currentStep].reply,
        step: currentStep,
      });
      nextStep();
    } else {
      pushMessage({
        id: generateMessageId(),
        role: MessageRole.Assistant,
        step: currentStep,
        text:
          result.message ??
          'Não foi possível processar sua mensagem. Tente novamente.',
      });
    }
  };

  const handleFileChange = (f: File | null) => {
    setCurriculumFile(f);
    if (f) {
      pushMessage({
        id: generateMessageId(),
        role: MessageRole.User,
        text: `Enviei a matriz: ${f.name}`,
        step: currentStep,
      });
    }
  };

  const handleMatrixUpload = async () => {
    if (curriculumFile) {
      const uploadRes = await uploadStudyMatrix({ file: curriculumFile });

      nextStep();

      return uploadRes;
    }
  };

  const handleCalendarConnected = () => {
    pushMessage({
      id: generateMessageId(),
      role: MessageRole.User,
      text: 'Conectei minha agenda ao google',
      step: currentStep,
    });

    pushMessage({
      id: generateMessageId(),
      role: MessageRole.Assistant,
      text: onboardingSteps[currentStep].reply,
      step: currentStep,
    });

    nextStep();
  };

  const CustomComponent = onboardingSteps[currentStep]?.customComponent;
  const placeholder = onboardingSteps[currentStep]?.placeholder;

  if (isLoading) {
    return <OnboardingLoadingLayout />;
  }

  if (currentStep === OnboardStep.Finalize) {
    const studentId = user?.studentId?._id;

    return (
      <OnboardingFinishLayout
        onContinue={() => {
          navigate(
            studentId
              ? paths.student.home.getHref(studentId)
              : paths.home.getHref(),
          );
        }}
      />
    );
  }

  return (
    <ContentLayout title='Onboarding'>
      <div className='relative flex flex-col flex-1 h-[calc(100vh-100px)] overflow-y-hidden items-center justify-center w-full'>
        <div className='relative z-10 flex flex-col h-full max-w-4xl overflow-y-hidden'>
          <div
            ref={scrollRef}
            className='flex-1 overflow-auto space-y-3 pb-4 overflow-y-hidden'
          >
            {messages.map((m) => {
              const isBot = m.role === MessageRole.Assistant;
              return (
                <div
                  key={m.id}
                  className={`flex gap-4 ${
                    isBot ? 'justify-start' : 'justify-end'
                  }`}
                >
                  <div className='flex gap-3 max-w-[75%]'>
                    <div className='flex flex-col gap-2 flex-1'>
                      <div
                        className={`rounded-2xl px-4 py-3 backdrop-blur-sm ${
                          isBot
                            ? 'bg-white/5 text-foreground shadow-lg border border-border/50'
                            : 'bg-muted/50 text-foreground shadow-lg border border-border/50'
                        }`}
                      >
                        <div className='whitespace-pre-wrap text-[15px]'>
                          {m.text}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
            {isProcessing && (
              <div className='flex gap-4 justify-start'>
                <div className='flex gap-3 max-w-[75%]'>
                  <div className='flex flex-col gap-2 flex-1'>
                    <div
                      className={
                        'rounded-2xl px-4 py-3 backdrop-blur-sm  bg-white/5 text-foreground shadow-lg border border-border/50'
                      }
                    >
                      <div className='whitespace-pre-wrap text-[15px]'>
                        Processando...
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            {CustomComponent && (
              <CustomComponent
                handleFileChange={handleFileChange}
                handleConfirm={handleMatrixUpload}
                isSaving={isSaving}
                onConnected={handleCalendarConnected}
              />
            )}
          </div>

          <div>
            <ChatBar
              handleSendMessage={({ message }) => {
                handleUserSend(message);
              }}
              disabled={!!CustomComponent}
              placeholder={placeholder}
            />
          </div>
        </div>
      </div>
    </ContentLayout>
  );
}
