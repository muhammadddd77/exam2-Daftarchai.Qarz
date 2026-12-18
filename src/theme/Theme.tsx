import { Moon, Sun } from "lucide-react";
import { useTranslation } from "react-i18next";
import { changeTheme } from "./changeTheme";

export default function Theme() {
  const { t } = useTranslation();

  return (
    <div className="card flex flex-wrap items-center gap-4">
      <p className="icon-box bg-accent/15 text-accent"><Moon /></p>
      <h2 className="mr-auto font-semibold">{t("Тема")}</h2>
      <div className="flex flex-wrap gap-2">
        <button onClick={() => changeTheme("light")} className="option light-option"><Sun /> {t("Светлая")}</button>
        <button onClick={() => changeTheme("dark")} className="option dark-option"><Moon /> {t("Тёмная")}</button>
      </div>
    </div>
  );
}
