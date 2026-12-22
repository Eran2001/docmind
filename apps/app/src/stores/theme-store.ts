import { create } from "zustand";

import { changeThemeWithWave } from "@/lib/theme-wave";

interface ThemeState {
  isDark: boolean;
  toggle: () => void;
  setDark: (dark: boolean) => void;
}

const STORAGE_KEY = "theme";

/* Kumo reads data-mode on the root element. */
const applyTheme = (dark: boolean) => {
  document.documentElement.dataset.mode = dark ? "dark" : "light";
};

/* The product is dark first: someone who has never chosen gets the dark theme, whatever their system says. */
const readPreference = () => localStorage.getItem(STORAGE_KEY) !== "light";

const initialDark = readPreference();
applyTheme(initialDark);

export const useThemeStore = create<ThemeState>((set, get) => ({
  isDark: initialDark,
  setDark: (dark) => {
    applyTheme(dark);
    localStorage.setItem(STORAGE_KEY, dark ? "dark" : "light");
    set({ isDark: dark });
  },
  toggle: () => changeThemeWithWave(() => get().setDark(!get().isDark)),
}));
