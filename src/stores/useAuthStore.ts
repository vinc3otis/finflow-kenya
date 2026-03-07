import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface MockUser {
  id: string;
  fullName: string;
  email: string;
}

interface AuthState {
  user: MockUser | null;
  isAuthenticated: boolean;
  hasCompletedSetup: boolean;
  hasSeenWhatsappPopup: boolean;

  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  loginWithGoogle: () => Promise<{ success: boolean }>;
  register: (fullName: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  completeSetup: () => void;
  dismissWhatsappPopup: () => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      hasCompletedSetup: false,
      hasSeenWhatsappPopup: false,

      login: async (email, _password) => {
        // Mock: any non-empty email/password succeeds
        if (!email || !_password) {
          return { success: false, error: "Email and password are required." };
        }
        const name = email.split("@")[0].replace(/[._]/g, " ");
        set({
          user: { id: "id-" + Date.now() + "-" + Math.random().toString(36).slice(2, 10), fullName: name, email },
          isAuthenticated: true,
          hasCompletedSetup: true,
          hasSeenWhatsappPopup: true,
        });
        return { success: true };
      },

      loginWithGoogle: async () => {
        set({
          user: { id: "id-" + Date.now() + "-" + Math.random().toString(36).slice(2, 10), fullName: "Google User", email: "user@gmail.com" },
          isAuthenticated: true,
          hasCompletedSetup: true,
          hasSeenWhatsappPopup: true,
        });
        return { success: true };
      },

      register: async (fullName, email, _password) => {
        if (!fullName || !email || !_password) {
          return { success: false, error: "All fields are required." };
        }
        set({
          user: { id: "id-" + Date.now() + "-" + Math.random().toString(36).slice(2, 10), fullName, email },
          isAuthenticated: true,
          hasCompletedSetup: false,
          hasSeenWhatsappPopup: false,
        });
        return { success: true };
      },

      completeSetup: () => set({ hasCompletedSetup: true }),
      dismissWhatsappPopup: () => set({ hasSeenWhatsappPopup: true }),

      logout: () => {
        set({
          user: null,
          isAuthenticated: false,
          hasCompletedSetup: false,
          hasSeenWhatsappPopup: false,
        });
      },
    }),
    {
      name: "fintracker-auth",
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        hasCompletedSetup: state.hasCompletedSetup,
        hasSeenWhatsappPopup: state.hasSeenWhatsappPopup,
      }),
    }
  )
);
