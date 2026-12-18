import { useTranslation } from "react-i18next";

export default function LanguageButtons() {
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
