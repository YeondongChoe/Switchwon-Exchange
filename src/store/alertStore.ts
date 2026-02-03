import { create } from 'zustand';

interface AlertStore {
  message: string;
  showAlert: (message: string) => void;
  closeAlert: () => void;
}

export const useAlertStore = create<AlertStore>((set) => ({
  message: '',
  showAlert: (message: string) => set({ message }),
  closeAlert: () => set({ message: '' }),
}));
