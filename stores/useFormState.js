import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

const useStore = create(
  persist(
    (set) => ({
      notaris: null,
      setNotaris: (data) => set((state) => ({ notaris: { ...state.data, ...data } })),

      developer: null,
      setDeveloper: (data) => set((state) => ({ developer: { ...state.data, ...data } })),

      kontraktor: null,
      setKontraktor: (data) => set((state) => ({ kontraktor: { ...state.data, ...data } })),

      mandor: null,
      setMandor: (data) => set((state) => ({ mandor: { ...state.data, ...data } })),

      lahan: null,
      setLahan: (data) => set((state) => ({ lahan: { ...state.data, ...data } })),

      vendor: null,
      setVendor: (data) => set((state) => ({ vendor: { ...state.data, ...data } })),

      supplier: null,
      setSupplier: (data) => set((state) => ({ supplier: { ...state.data, ...data } })),

      kjpp: null,
      setKjpp: (data) => set((state) => ({ kjpp: { ...state.data, ...data } })),

      arsitek: null,
      setArsitek: (data) => set((state) => ({ arsitek: { ...state.data, ...data } })),

      survey: null,
      setSurvey: (data) => set((state) => ({ survey: { ...state.data, ...data } })),

      register: null,
      setRegister: (data) => set((state) => ({ register: { ...state.data, ...data } })),

      dataKPR: null,
      setDataKPR: (data) => set((state) => ({ register: { ...state.data, ...data } })),

      dataPribadi: null,
      setDataPribadi: (data) => set((state) => ({ register: { ...state.data, ...data } })),

      landLord: null,
      setLandLord: (data) => set((state) => ({ landLord: { ...state.data, ...data } })),

      flipper: null,
      setFlipper: (data) => set((state) => ({ flipper: { ...state.data, ...data } })),

      survey: null,
      setSurvey: (data) => set((state) => ({ survey: { ...state.data, ...data } })),
      
      getwork: null,
      setGetwork: (data) => set((state) => ({ getwork: { ...state.data, ...data } })),

      getart: null,
      setGetart: (data) => set((state) => ({ getart: { ...state.data, ...data } })),
    }),
    {
      name: "formData",
      storage: createJSONStorage(() => localStorage),
    }
  )
);

export default useStore;
