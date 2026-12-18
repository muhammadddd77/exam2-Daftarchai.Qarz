import { Moon, Sun } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Theme() {
  const { t } = useTranslation();

  function changeTheme() {
    const isDark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }

  return (
    <button onClick={changeTheme} title={t("Тема")} className="icon-button">
      <Moon className="dark:hidden" />
      <Sun className="hidden dark:block" />
    </button>
  );
}
