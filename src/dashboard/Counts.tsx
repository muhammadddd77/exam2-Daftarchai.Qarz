import { useTranslation } from "react-i18next";
import type { Summary } from "../types";
import Card from "../design/components/Card";
import ProgressBar from "../design/components/ProgressBar";

export default function Counts({ summary }: { summary: Summary }) {
  const { t } = useTranslation();

  let paidPercent = 0;
  if (summary.counts.total > 0) paidPercent = (summary.counts.paid / summary.counts.total) * 100;

  return (
    <Card className="sm:col-span-2 lg:col-span-1">
      <h2 className="subtitle">{t("Всего долгов")}: {summary.counts.total}</h2>
      <div className="mt-4"><ProgressBar percent={paidPercent} color="green" /></div>
      <p className="mt-5 flex justify-between text-slate-500">{t("Не оплачены")} <b className="text-main">{summary.counts.pending}</b></p>
      <p className="mt-5 flex justify-between text-slate-500">{t("Оплачены частично")} <b className="text-main">{summary.counts.partial}</b></p>
      <p className="mt-5 flex justify-between text-slate-500">{t("Оплачены")} <b className="text-main">{summary.counts.paid}</b></p>
      <p className="mt-5 flex justify-between text-slate-500">{t("Контакты")} <b className="text-main">{summary.contacts_count}</b></p>
    </Card>
  );
}
