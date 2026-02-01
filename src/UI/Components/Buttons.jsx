import { useTheme } from "../Theme/ThemeContext";
import { Sun, Moon, ChevronRight } from "lucide-react";

const ButtonComponent = ({ text, onClick }) => (
  <div className="relative group">
    <button
      onClick={onClick}
      className="relative inline-block p-px font-semibold leading-6 shadow-2xl cursor-pointer rounded-xl transition-transform duration-300 ease-in-out hover:scale-105 active:scale-95"
      style={{
        background: "var(--color-surface)",
        border: "1px solid var(--color-border)",
      }}
    >
      <span
        className="absolute inset-0 rounded-xl p-[2px] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "linear-gradient(90deg, var(--color-primary), var(--color-secondary))",
        }}
      />
      <span
        className="relative z-10 block px-6 py-3 rounded-xl"
        style={{
          background: "var(--color-surface)",
          color: "var(--color-text)",
        }}
      >
        <div className="relative z-10 flex items-center space-x-2">
          <span className="transition-all duration-500 group-hover:translate-x-1">
            {text}
          </span>
          <ChevronRight className="w-6 h-6 transition-transform duration-500 group-hover:translate-x-1" />
        </div>
      </span>
    </button>
  </div>
);

const ThemeToggle = () => {
  const { themeName, toggleTheme } = useTheme();
  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-xl border-theme surface transition-all hover:scale-105 active:scale-95"
    >
      {themeName === "light" ? (
        <Moon
          className="w-5 h-5 primary"
          style={{ color: "var(--color-primary)" }}
        />
      ) : (
        <Sun
          className="w-5 h-5 primary"
          style={{ color: "var(--color-primary)" }}
        />
      )}
    </button>
  );
};

function IconButton({ text, onClick, Icon }) {
  return (
    <button
      onClick={onClick}
      className="px-4 py-2 rounded-lg font-medium hover:shadow-lg transition-all  duration-300 transform hover:scale-110 hover:-translate-y-1 flex items-center group"
      style={{
        background: "var(--color-on-primary)",
        color: "var(--color-muted)",
        border: "1px solid var(--color-border)",
      }}
    >
      <Icon className="w-4 h-4 mr-2 transition-transform duration-300 group-hover:scale-125" />
      {text}
    </button>
  );
}

export { ButtonComponent, ThemeToggle, IconButton };
