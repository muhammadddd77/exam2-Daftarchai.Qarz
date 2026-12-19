import { useTranslation } from "react-i18next";
import Card from "../design/components/Card";

export default function Privacy() {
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
