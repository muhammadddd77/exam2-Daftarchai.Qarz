import { useTranslation } from "react-i18next";
import type { Summary } from "../types";

export default function Counts({ summary }: { summary: Summary }) {
  const { t } = useTranslation();

  return (
    <div className="card grid grid-cols-2 gap-4 sm:grid-cols-5">
      <p className="text-slate-500">{t("Всего долгов")} <b className="block text-2xl text-main">{summary.counts.total}</b></p>
      <p className="text-slate-500">{t("Не оплачены")} <b className="block text-2xl text-main">{summary.counts.pending}</b></p>
      <p className="text-slate-500">{t("Оплачены частично")} <b className="block text-2xl text-main">{summary.counts.partial}</b></p>
      <p className="text-slate-500">{t("Оплачены")} <b className="block text-2xl text-main">{summary.counts.paid}</b></p>
      <p className="text-slate-500">{t("Контакты")} <b className="block text-2xl text-main">{summary.contacts_count}</b></p>
    </div>
  );
}
