import { useTranslation } from "react-i18next";
import type { Summary } from "../types";
import Card from "../design/components/Card";

export default function Counts({ summary }: { summary: Summary }) {
  const { t } = useTranslation();

  return (
    <Card className="sm:col-span-2 lg:col-span-1">
      <h2 className="subtitle">{t("Всего долгов")}: {summary.counts.total}</h2>
      <p className="mt-5 flex justify-between text-slate-500">{t("Не оплачены")} <b className="text-main">{summary.counts.pending}</b></p>
      <p className="mt-5 flex justify-between text-slate-500">{t("Оплачены частично")} <b className="text-main">{summary.counts.partial}</b></p>
      <p className="mt-5 flex justify-between text-slate-500">{t("Оплачены")} <b className="text-main">{summary.counts.paid}</b></p>
      <p className="mt-5 flex justify-between text-slate-500">{t("Контакты")} <b className="text-main">{summary.contacts_count}</b></p>
    </Card>
  );
}
