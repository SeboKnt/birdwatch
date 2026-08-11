import React, { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";
import { getTheme, saveTheme } from "../utils/storage";

export default function ThemeToggle() {
  const [theme, setTheme] = useState(getTheme());

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    saveTheme(theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <button
      onClick={toggleTheme}
      className="theme-btn"
      aria-label="Theme umschalten"
      title={`Zu ${theme === "dark" ? "Helltone" : "Dunkelton"} wechseln`}
    >
      {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  );
}
