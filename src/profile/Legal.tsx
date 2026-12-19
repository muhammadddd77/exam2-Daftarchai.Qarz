import { useTranslation } from "react-i18next";
import Card from "../design/components/Card";

export function Terms() {
  const { t } = useTranslation();

  return (
    <div className="grid max-w-4xl gap-4">
      <h1 className="title">{t("Условия")}</h1>
      <Card className="grid gap-3">
        <p>{t("Это учебный проект для учёта долгов.")}</p>
        <p>{t("Сайт не переводит деньги, он только хранит записи.")}</p>
        <p>{t("Проверяйте суммы и даты, которые вы вводите.")}</p>
      </Card>
    </div>
  );
}

export function Privacy() {
  const { t } = useTranslation();

  return (
    <div className="grid max-w-4xl gap-4">
      <h1 className="title">{t("Конфиденциальность")}</h1>
      <Card className="grid gap-3">
        <p>{t("Сайт хранит ваше имя, email, контакты, долги и платежи.")}</p>
        <p>{t("Другие пользователи не видят ваши записи.")}</p>
        <p>{t("При выходе данные для входа удаляются из браузера.")}</p>
      </Card>
    </div>
  );
}
