import { create } from 'zustand';

import { ChatMode } from '@/types/api';

type ModuleState = {
  activeModule: ChatMode | null;
  setActiveModule: (mode: ChatMode | null) => void;
};

export const useModuleStore = create<ModuleState>((set) => ({
  activeModule: null,
  setActiveModule: (mode) => set({ activeModule: mode }),
}));

const STUDY_MODULES = new Set<ChatMode>([
  ChatMode.THINK,
  ChatMode.TEST,
  ChatMode.SIM,
]);

export function isStudyModule(mode: ChatMode | null): boolean {
  return mode !== null && STUDY_MODULES.has(mode);
}

export function detectModuleFromPath(pathname: string): ChatMode | null {
  if (pathname.includes('/chat/think')) return ChatMode.THINK;
  if (pathname.includes('/chat/test')) return ChatMode.TEST;
  if (pathname.includes('/chat/sim')) return ChatMode.SIM;
  return null;
}
