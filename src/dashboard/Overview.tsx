import { useTranslation } from "react-i18next";
import CountUp from "../layout/CountUp";
import { sumMonth } from "../lib/format";
import type { Debt, Summary } from "../types";
import LineChart from "./LineChart";
import Trend from "./Trend";

export default function Overview({ debts, summary }: { debts: Debt[]; summary: Summary }) {
  const { t, i18n } = useTranslation();
  const today = new Date();
  const names: string[] = [];
  const theyOwe: number[] = [];
  const iOwe: number[] = [];
  const difference: number[] = [];

  for (let i = 0; i < 12; i++) {
    const month = new Date(today.getFullYear(), today.getMonth() - 11 + i);
    names.push(month.toLocaleDateString(i18n.language, { month: "short" }).slice(0, 3));
    theyOwe.push(sumMonth(debts, month, "they_owe_me"));
    iOwe.push(sumMonth(debts, month, "i_owe_them"));
    difference.push(theyOwe[i] - iOwe[i]);
  }

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <div className="card flex flex-col lg:col-span-2">
        <p className="text-slate-500">{t("Чистый итог")}</p>
        <p className="text-4xl font-semibold tracking-tight md:text-5xl"><CountUp value={summary.outstanding.net_balance} /> <small className="text-lg font-normal text-slate-500">TJS</small></p>

        <div className="mt-4 flex flex-wrap gap-x-8 gap-y-2">
          <p className="text-slate-500">{t("Мне должны")} <b className="font-semibold text-green-600"><CountUp value={summary.outstanding.they_owe_me} /></b></p>
          <p className="text-slate-500">{t("Я должен")} <b className="font-semibold text-red-500"><CountUp value={summary.outstanding.i_owe_them} /></b></p>
        </div>

        <p className="mt-auto pt-6 text-sm text-slate-500">{t("Разница новых долгов по месяцам")}</p>
        <div className="mt-2 text-accent"><LineChart sums={difference} height="h-36" /></div>
        <div className="mt-2 flex justify-between text-[10px] text-slate-500 md:text-xs">
          {names.map((name) => <span key={name}>{name}</span>)}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
        <Trend title={t("Мне должны за месяц")} sums={theyOwe} color="text-green-600" />
        <Trend title={t("Я должен за месяц")} sums={iOwe} color="text-red-500" />
      </div>
    </div>
  );
}
