import { useTranslation } from "react-i18next";
import Language from "../layout/Language";
import Theme from "../theme/Theme";

export default function Settings() {
  const { t } = useTranslation();

  return (
    <div className="grid max-w-xl gap-4">
      <h1 className="title">{t("Настройки")}</h1>

      <div className="card grid gap-4">
        <div className="flex items-center justify-between">{t("Тема")} <Theme /></div>
        <div className="flex items-center justify-between">{t("Язык")} <Language /></div>
      </div>
    </div>
  );
}
