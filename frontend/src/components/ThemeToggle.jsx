import { useTheme } from "../context/ThemeProvider";
import { themeToggle } from "../utils/classes";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={themeToggle}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
    >
      {theme === "dark" ? "light" : "dark"}
    </button>
  );
}
