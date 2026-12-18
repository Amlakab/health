import { create } from "zustand";
import { useAuthStore } from "./authStore";

interface ActingPatientState {
  /** The patient profile currently being viewed — the caller's own record, or a dependant's. */
  actingPatientId: string | null;
  setActingPatient: (patientId: string | null) => void;
}


export const useActingPatientStore = create<ActingPatientState>((set) => ({
  actingPatientId: null,
  setActingPatient: (actingPatientId) => set({ actingPatientId }),
}));

useAuthStore.subscribe((state, prev) => {
  if (state.user?.id !== prev.user?.id) {
    useActingPatientStore.getState().setActingPatient(null);
  }
});
