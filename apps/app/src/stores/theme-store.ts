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

const readPreference = () => {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored === "dark" || (stored === null && window.matchMedia("(prefers-color-scheme: dark)").matches);
};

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
