import { Moon, Sun } from "lucide-react";
import { useTranslation } from "react-i18next";
import { changeTheme } from "./changeTheme";

export default function ThemeSwitch() {
  const { t } = useTranslation();

  function onClick() {
    const isDark = document.documentElement.classList.contains("dark");
    if (isDark) changeTheme("light");
    else changeTheme("dark");
  }

  return (
    <button onClick={onClick} title={t("Тема")} aria-label={t("Тема")} className="theme-switch">
      <Sun className="text-accent dark:text-slate-500" />
      <Moon className="dark:text-accent" />
    </button>
  );
}
