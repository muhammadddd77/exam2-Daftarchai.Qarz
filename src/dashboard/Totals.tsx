import { ArrowDownLeft, ArrowUpRight, Wallet } from "lucide-react";
import { useTranslation } from "react-i18next";
import { showNumber } from "../lib/format";
import type { Summary } from "../types";

export default function Totals({ summary }: { summary: Summary }) {
  const { t } = useTranslation();

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      <div className="card sm:col-span-2 xl:col-span-1">
        <div className="flex items-start justify-between">
          <p className="text-slate-500">{t("Чистый итог")}</p>
          <p className="rounded-xl bg-slate-200 p-3 text-slate-500"><Wallet /></p>
        </div>
        <p className="text-3xl font-bold">{showNumber(summary.outstanding.net_balance)} <small className="text-lg text-slate-500">TJS</small></p>
      </div>

      <div className="card">
        <div className="flex items-start justify-between">
          <p className="text-slate-500">{t("Мне должны")}</p>
          <p className="rounded-xl bg-green-100 p-3 text-green-600"><ArrowDownLeft /></p>
        </div>
        <p className="text-3xl font-bold text-green-600">{showNumber(summary.outstanding.they_owe_me)} <small className="text-lg text-slate-500">TJS</small></p>
      </div>

      <div className="card">
        <div className="flex items-start justify-between">
          <p className="text-slate-500">{t("Я должен")}</p>
          <p className="rounded-xl bg-red-100 p-3 text-red-500"><ArrowUpRight /></p>
        </div>
        <p className="text-3xl font-bold text-red-500">{showNumber(summary.outstanding.i_owe_them)} <small className="text-lg text-slate-500">TJS</small></p>
      </div>
    </div>
  );
}
