import { useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Theme() {
  const { t } = useTranslation();
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  function changeTheme() {
    const newTheme = theme === "dark" ? "light" : "dark";
    document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme", newTheme);
    setTheme(newTheme);
  }

  return <button onClick={changeTheme} title={t("Тема")} className="icon-button">{theme === "dark" ? <Sun /> : <Moon />}</button>;
}
