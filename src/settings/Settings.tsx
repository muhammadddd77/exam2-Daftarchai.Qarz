import { useTranslation } from "react-i18next";
import LanguageCard from "../layout/LanguageCard";
import Theme from "../theme/Theme";

export default function Settings() {
  const { t } = useTranslation();

  return (
    <div className="grid max-w-4xl gap-4">
      <h1 className="title">{t("Настройки")}</h1>
      <Theme />
      <LanguageCard />
    </div>
  );
}
