import { Globe } from "lucide-react";
import { useTranslation } from "react-i18next";
import LanguageButtons from "./LanguageButtons";

export default function Language() {
  const { t, i18n } = useTranslation();

  let code = "RU";
  if (i18n.language === "en") code = "EN";
  if (i18n.language === "tg") code = "TJ";

  return (
    <>
      <button popoverTarget="language" title={t("Язык")} aria-label={t("Язык")} className="icon-button flex! w-auto! items-center gap-1.5 px-2 text-sm font-medium"><Globe /> {code}</button>

      <div popover="auto" id="language" className="dropdown">
        <p className="subtitle mb-4">{t("Язык")}</p>
        <LanguageButtons />
      </div>
    </>
  );
}
