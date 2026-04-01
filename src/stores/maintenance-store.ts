import { create } from 'zustand';

type MaintenanceStore = {
  isMaintenance: boolean;
  setMaintenance: (status: boolean) => void;
};

export const useMaintenanceStore = create<MaintenanceStore>((set) => ({
  isMaintenance: false,
  setMaintenance: (status) => set({ isMaintenance: status }),
}));
