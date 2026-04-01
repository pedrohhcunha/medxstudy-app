import type { ComponentType } from 'react';

import { ChatMode } from '@/types/api';
import { BrainIcon, TestTube01Icon, TextCheckIcon } from 'hugeicons-react';
import { DnxIcon } from '@/components/ui/dnx-icon';

export type ChatModeMeta = {
  label: string;
  icon: ComponentType<{ className?: string }>;
  colorClassName: string; // Tailwind text color (used by badge/dropdowns)
  placeholder: string;
};

export const CHAT_MODE_CONFIG: Record<ChatMode, ChatModeMeta> = {
  [ChatMode.THINK]: {
    label: 'Think',
    icon: BrainIcon,
    colorClassName: 'text-purple-400',
    placeholder:
      'Qual tema você quer entender melhor? Tente explicar com suas palavras ou diga por onde quer começar o raciocínio.',
  },
  [ChatMode.TEST]: {
    label: 'Test',
    icon: TextCheckIcon,
    colorClassName: 'text-amber-400',
    placeholder:
      'Quer testar seu conhecimento? Informe o tema ou nível desejado para começar as questões.',
  },
  [ChatMode.SIM]: {
    label: 'Sim',
    icon: TestTube01Icon,
    colorClassName: 'text-green-400',
    placeholder:
      'Pronto para um caso clínico? Descreva o tema ou inicie para tomar decisões e conduzir o atendimento.',
  },
  [ChatMode.DEFAULT]: {
    label: 'DNX',
    icon: DnxIcon,
    colorClassName: 'text-foreground',
    placeholder:
      'Descreva sua dúvida, objetivo ou dificuldade de estudo... Posso te orientar, organizar seu plano ou indicar o próximo passo ideal.',
  },
};

export const CHAT_MODES = Object.values(ChatMode) as ChatMode[];

export function isChatMode(mode: unknown): mode is ChatMode {
  return CHAT_MODES.includes(mode as ChatMode);
}

export function getChatModeMeta(mode?: ChatMode | string | null): ChatModeMeta {
  if (isChatMode(mode)) {
    return CHAT_MODE_CONFIG[mode];
  }

  return CHAT_MODE_CONFIG[ChatMode.DEFAULT];
}

export function getChatModeLabel(mode?: ChatMode | string | null): string {
  return getChatModeMeta(mode).label;
}

export function getChatModeIcon(
  mode?: ChatMode | string | null,
): ChatModeMeta['icon'] {
  return getChatModeMeta(mode).icon;
}

export function getChatModePlaceholder(
  mode?: ChatMode | string | null,
): string {
  return getChatModeMeta(mode).placeholder;
}
