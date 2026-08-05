import { create } from 'zustand'
import type { Language, UserType } from '@/types/app'

type AppState = {
  userType: UserType | null
  language: Language
  setUserType: (userType: UserType) => void
  clearUserType: () => void
  setLanguage: (language: Language) => void
}

export const useAppStore = create<AppState>((set) => ({
  userType: null,
  language: 'en',
  setUserType: (userType) => set({ userType }),
  clearUserType: () => set({ userType: null }),
  setLanguage: (language) => set({ language }),
}))
