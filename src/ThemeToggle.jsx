import { useTheme } from "./ThemeContext";

export default function ThemeToggle({ className = "" }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Light mode" : "Dark mode"}
      className={className}
      style={{
        background: "transparent",
        border: "1px solid var(--border)",
        color: "var(--text)",
        width: 38,
        height: 38,
        borderRadius: 10,
        cursor: "pointer",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "1.05rem",
        lineHeight: 1,
        transition: "background 0.2s, border-color 0.2s, color 0.2s",
      }}
    >
      {isDark ? "☀️" : "🌙"}
    </button>
  );
}