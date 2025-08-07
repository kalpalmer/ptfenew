import { create } from "zustand";

export const useAuthMode = create((set, get) => {
  return {
    authMode: "login",
    authModal: false,
    authModalSecond: false,
    checkEmail: false,
    verifyEmail: false,
    resetSuccess: false,
    deletePassword: false,
    resetToken: false,

    loginMode: () => set({ authMode: "login", authModal: true }),
    loginModeSecond: () => set({ authMode: "login", authModalSecond: true }),
    registerMode: () => set({ authMode: "register", authModal: true }),
    forgotMode: () => set({ authMode: "forgot", authModal: true }),

    setAuthModal: (modal) =>
      set((state) => ({
        authModal: modal,
      })),
    setAuthModalSecond: (modal) =>
      set((state) => ({
        authModalSecond: modal,
      })),
    setCheckEmail: (modal) =>
      set((state) => ({
        checkEmail: modal,
      })),
    setVerifyEmail: (modal) =>
      set((state) => ({
        verifyEmail: modal,
      })),
    setResetSuccess: (modal) =>
      set((state) => ({
        resetSuccess: modal,
      })),
    setDeletePasswordSuccess: (modal) =>
      set((state) => ({
        deletePassword: modal,
      })),
    setTokenReset: (modal) =>
      set((state) => ({
        resetToken: modal,
      })),
  };
});
