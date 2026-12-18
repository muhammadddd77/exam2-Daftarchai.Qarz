import { useTranslation } from "react-i18next";

export default function Terms() {
  const { t } = useTranslation();

  return (
    <div className="grid max-w-4xl gap-4">
      <h1 className="title">{t("Условия")}</h1>
      <div className="card grid gap-3">
        <p>{t("Это учебный проект для учёта долгов.")}</p>
        <p>{t("Сайт не переводит деньги, он только хранит записи.")}</p>
        <p>{t("Проверяйте суммы и даты, которые вы вводите.")}</p>
      </div>
    </div>
  );
}
