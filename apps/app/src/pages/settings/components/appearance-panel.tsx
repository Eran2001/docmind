import * as Icon from "@/components/icons";

import { useThemeStore } from "@/stores/theme-store";

const Preview = ({ mode }: { mode: "dark" | "light" }) => (
  <span className="theme-art" data-theme-art={mode} aria-hidden="true">
    <i />
    <span>
      <i className="paper-bar" />
      <i className="paper-bar" />
      <i className="paper-bar" />
    </span>
    <span>
      <i>
        <i className="paper-bar" />
      </i>
    </span>
  </span>
);

/** Two cards that show how the whole product looks in each mode. */
export const AppearancePanel = () => {
  const isDark = useThemeStore((state) => state.isDark);
  const setDark = useThemeStore((state) => state.setDark);

  return (
    <section className="pn set-panel">
      <h2>Appearance</h2>
      <div className="theme-grid">
        {(["dark", "light"] as const).map((mode) => (
          <button key={mode} type="button" className="theme-card" aria-pressed={(mode === "dark") === isDark} onClick={() => setDark(mode === "dark")}>
            <Preview mode={mode} />
            <span className="theme-name">
              {mode === "dark" ? "Dark" : "Light"}
              {(mode === "dark") === isDark && <Icon.Check size={18} />}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
};
