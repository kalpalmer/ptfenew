import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import Cookies from "js-cookie";

const useAuth = create(
  persist(
    (set, get) => ({
      isLogin: Cookies.get("token") ? true : false,
      // profile: state.profile,

      login: (data) => {
        let expired = new Date(new Date().getTime() + data.expireIn * 60 * 1000);

        set((state) => ({
          isLogin: true,
          profile: {
            fullname: data.fullname,
            email: data.email,
            phone: data.phone,
            expireIn: Cookies.set("token", data.token, {
              expires: expired,
            }),
          },
        }));
      },
      logout: () => {
        Cookies.remove("token");
        set(() => ({
          isLogin: false,
          token: null,
          profile: {},
        }));
      },
      register: (data) => {
        set((state) => ({
          daftar: {
            fullname: data.fullname,
            email: data.email,
            phone: data.phone,
            password: data.password,
          },
        }));
      },
      delete: (data) => {
        set((state) => ({
          hapus: {
            password: data.password,
            expireIn: Cookies.set("token", data.token, {
              expires: expired,
            }),
          },
        }));
      },
      forget: (data) => {
        set((state) => ({
          email: { email: data.email },
        }));
      },
    }),
    {
      fullname: "authenticated",
      storage: createJSONStorage(() => localStorage),
    }
  )
);

export default useAuth;
