import { Globe, Languages } from "lucide-react";
import { useTranslation } from "react-i18next";
import Card from "../design/components/Card";

function LanguageButtons() {
  const { i18n } = useTranslation();

  function changeLanguage(lang: string) {
    i18n.changeLanguage(lang);
    localStorage.setItem("lang", lang);
  }

  return (
    <div className="flex flex-wrap gap-2">
      <button onClick={() => changeLanguage("en")} className={i18n.language === "en" ? "option active" : "option"}><small>GB</small> English</button>
      <button onClick={() => changeLanguage("ru")} className={i18n.language === "ru" ? "option active" : "option"}><small>RU</small> Русский</button>
      <button onClick={() => changeLanguage("tg")} className={i18n.language === "tg" ? "option active" : "option"}><small>TJ</small> Тоҷикӣ</button>
    </div>
  );
}

export function LanguageCard() {
  const { t } = useTranslation();

  return (
    <Card className="grid gap-5">
      <div className="flex items-center gap-4">
        <p className="icon-box bg-cyan-500/10 text-cyan-500"><Languages /></p>
        <h2 className="font-semibold">{t("Язык")}</h2>
      </div>
      <LanguageButtons />
    </Card>
  );
}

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
