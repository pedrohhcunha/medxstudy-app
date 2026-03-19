import type { ComponentType } from 'react';

import { ChatMode } from '@/types/api';
import {
  BrainIcon,
  Message01Icon,
  TestTube01Icon,
  TextCheckIcon,
} from 'hugeicons-react';

export type ChatModeMeta = {
  label: string;
  icon: ComponentType<{ className?: string }>;
  colorClassName: string; // Tailwind text color (used by badge/dropdowns)
};

export const CHAT_MODE_CONFIG: Record<ChatMode, ChatModeMeta> = {
  [ChatMode.THINK]: {
    label: 'Think',
    icon: BrainIcon,
    colorClassName: 'text-purple-400',
  },
  [ChatMode.TEST]: {
    label: 'Test',
    icon: TextCheckIcon,
    colorClassName: 'text-amber-400',
  },
  [ChatMode.SIM]: {
    label: 'Sim',
    icon: TestTube01Icon,
    colorClassName: 'text-green-400',
  },
  [ChatMode.DEFAULT]: {
    label: 'DNX',
    icon: Message01Icon,
    colorClassName: 'text-foreground',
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
