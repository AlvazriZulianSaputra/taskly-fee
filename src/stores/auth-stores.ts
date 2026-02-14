import { create } from "zustand";
import { persist } from "zustand/middleware";

export type AuthUser = {
    id: string;
    name: string;
    email: string;
};

type AuthState = {
    user: AuthUser | null;
    apiKey: string | null;
    isAuthenticated: boolean;
    login: (payload: { apiKey: string; user: AuthUser }) => void;
    logout: () => void;
    setUser: (user: AuthUser | null) => void;
};

export const useAuthStore = create<AuthState>()(
    persist(
        (set, get) => ({
            user: null,
            apiKey: null,
            isAuthenticated: false,
            login: ({ apiKey, user }) => {
                set({
                    apiKey,
                    user,
                    isAuthenticated: !!apiKey,
                });
            },
            logout: () => {
                set({
                    user: null,
                    apiKey: null,
                    isAuthenticated: false,
                });
            },
            setUser: (user: AuthUser | null) => {
                return set({
                    user,
                    isAuthenticated: !!get().apiKey // buat cek apikeynya masuk(terotentikasi) apa ga kalo masuk true
                });
            }
        }),
        {
            name: "focentry-auth",
            partialize: (state) => ({
                user: state.user,
                apiKey: state.apiKey,
                isAuthenticated: state.isAuthenticated
            })
        }
    )
);