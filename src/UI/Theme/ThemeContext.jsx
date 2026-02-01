import { createContext, useContext, useEffect, useState } from "react";

const lightTheme = {
  name: "light",
  colors: {
    primary: "#7c3aed", // purple-600
    onPrimary: "#ffffff",
    secondary: "#ec4899", // pink-500
    onSecondary: "#ffffff",
    background: "#f8fafc", // slate-50
    surface: "#ffffff",
    text: "#0f172a", // slate-900
    muted: "#6b7280", // gray-500
    border: "#e6e7ea",
    cursor: "#ffffff",
    surface_cursore: "#2e1065",
    cursor_glow: "#a855f7",
  },
};

const darkTheme = {
  name: "dark",
  colors: {
    primary: "#8b5cf6", // purple-500
    onPrimary: "#0f172a",
    secondary: "#f472b6", // pink-400
    onSecondary: "#0f172a",
    background: "#0b1220", // near-black navy
    surface: "#0f172a",
    text: "#e6eef8", // light text
    muted: "#9ca3af",
    border: "#1f2937",
    cursor: "#d946ef",
    surface_cursore: "#f5f3ff",
    cursor_glow: "#a91fdb",
  },
};

const ThemeContext = createContext(null);

function applyTheme(theme) {
  const root = document.documentElement;
  const c = theme.colors;
  root.style.setProperty("--color-primary", c.primary);
  root.style.setProperty("--color-on-primary", c.onPrimary);
  root.style.setProperty("--color-secondary", c.secondary);
  root.style.setProperty("--color-on-secondary", c.onSecondary);
  root.style.setProperty("--color-background", c.background);
  root.style.setProperty("--color-surface", c.surface);
  root.style.setProperty("--color-text", c.text);
  root.style.setProperty("--color-muted", c.muted);
  root.style.setProperty("--color-cursor", c.cursor);
  root.style.setProperty("--cursor-glow", c.cursor_glow);
  root.style.setProperty("--surf-cursor", c.surface_cursore);
  root.style.setProperty("--color-border", c.border);
  root.setAttribute("data-theme", theme.name);
}

export function ThemeProvider({ children }) {
  const [themeName, setThemeName] = useState(() => {
    try {
      const saved = localStorage.getItem("theme");
      return saved || "dark";
    } catch (e) {
      return "dark";
    }
  });

  const theme = themeName === "light" ? lightTheme : darkTheme;

  useEffect(() => {
    applyTheme(theme);
    try {
      localStorage.setItem("theme", themeName);
    } catch (e) {}
  }, [themeName]);

  useEffect(() => {
    // inject helper classes that refer to CSS variables so components can use them via className
    if (document.getElementById("theme-helper-styles")) return;
    const style = document.createElement("style");
    style.id = "theme-helper-styles";
    style.textContent = `
      .bg-theme { background: var(--color-background) !important; }
      .surface { background: var(--color-surface) !important; }
      .bg-accent { background: linear-gradient(90deg, var(--color-primary), var(--color-secondary)) !important; }
      .text-theme { color: var(--color-text) !important; }
      .text-muted { color: var(--color-muted) !important; }
      .text-on-secondary { color: var(--color-on-secondary) !important; }
      .text-on-primary { color: var(--color-on-primary) !important; }
      .theme-placeholder::placeholder { color: var(--color-muted) !important; }
      .border-theme { border-color: var(--color-border) !important; }
      .btn-accent { background: linear-gradient(90deg, var(--color-primary), var(--color-secondary)); color: var(--color-on-primary); }
    `;
    document.head.appendChild(style);
    return () => {
      /* keep styles for app lifetime */
    };
  }, []);

  const toggleTheme = () =>
    setThemeName((prev) => (prev === "light" ? "dark" : "light"));

  return (
    <ThemeContext.Provider
      value={{ themeName, theme, setThemeName, toggleTheme }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}

export { lightTheme, darkTheme };
