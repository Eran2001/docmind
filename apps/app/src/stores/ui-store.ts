import { create } from "zustand";

const SIDEBAR_COLLAPSED_KEY = "sidebarCollapsed";

interface UIState {
  /** The desktop choice, remembered in this browser. Someone who has never chosen gets the slim icon rail. */
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (collapsed: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
  sidebarCollapsed: localStorage.getItem(SIDEBAR_COLLAPSED_KEY) !== "false",
  setSidebarCollapsed: (collapsed) => {
    localStorage.setItem(SIDEBAR_COLLAPSED_KEY, String(collapsed));
    set({ sidebarCollapsed: collapsed });
  },
}));
