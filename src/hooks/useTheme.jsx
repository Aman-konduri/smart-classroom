import { createContext, useContext, useState, useLayoutEffect } from "react";
import { loadTheme, saveTheme } from "../services/classroomService";
import { Sun, Moon } from "lucide-react";
const Context = createContext(null);
export const useTheme = () => useContext(Context);
export function ThemeProvider({ children }) {
  const [theme, set] = useState(loadTheme);
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
  function setTheme(value) {
    saveTheme(value);
    set(value);
  }
  return (
    <Context.Provider value={{ theme, setTheme }}>{children}</Context.Provider>
  );
}
export function ThemeButton() {
  const { theme, setTheme } = useTheme();
  const next = theme === "dark" ? "light" : "dark";
  return (
    <button
      type="button"
      className="icon-btn"
      aria-label={"Switch to " + next + " mode"}
      title={"Switch to " + next + " mode"}
      onClick={() => setTheme(next)}
    >
      {theme === "dark" ? <Sun /> : <Moon />}
    </button>
  );
}
