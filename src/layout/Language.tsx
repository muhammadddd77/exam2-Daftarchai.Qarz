import { Languages } from "lucide-react";
import { useTranslation } from "react-i18next";
import LanguageButtons from "./LanguageButtons";

export default function Language() {
  const { t } = useTranslation();

  return (
    <>
      <button popoverTarget="language" title={t("Язык")} className="icon-button"><Languages /></button>

      <div popover="auto" id="language" className="dropdown">
        <p className="subtitle mb-4">{t("Язык")}</p>
        <LanguageButtons />
      </div>
    </>
  );
}
