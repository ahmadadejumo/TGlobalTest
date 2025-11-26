import { create } from 'zustand';
import { DUMMY_PATIENTS, Patient } from '../data/dummy';

type State = {
  patients: Patient[];
  expandedId?: string | null;
  setPatients: (p: Patient[]) => void;
  toggleExpand: (id: string) => void;
};

export const usePatientsStore = create<State>((set) => ({
  patients: DUMMY_PATIENTS,
  expandedId: null,
  setPatients: (p) => set({ patients: p }),
  toggleExpand: (id) => set((s) => ({ expandedId: s.expandedId === id ? null : id })),
}));
