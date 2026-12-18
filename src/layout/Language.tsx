import { useTranslation } from "react-i18next";

export default function Language() {
  const { t, i18n } = useTranslation();

  function changeLanguage(lang: string) {
    i18n.changeLanguage(lang);
    localStorage.setItem("lang", lang);
  }

  return (
    <select value={i18n.language} onChange={(e) => changeLanguage(e.target.value)} title={t("Язык")} className="mt-0 w-auto p-2">
      <option value="ru">RU</option>
      <option value="en">EN</option>
      <option value="tg">TJ</option>
    </select>
  );
}
