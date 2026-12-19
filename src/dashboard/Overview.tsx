import { useTranslation } from "react-i18next";
import CountUp from "../layout/CountUp";
import { sumMonth } from "../lib/format";
import type { Debt, Summary } from "../types";
import LineChart from "../design/charts/LineChart";
import Trend from "./Trend";
import Card from "../design/components/Card";

export default function Overview({ debts, summary }: { debts: Debt[]; summary: Summary }) {
  const { t, i18n } = useTranslation();
  const today = new Date();
  const names: string[] = [];
  const theyOwe: number[] = [];
  const iOwe: number[] = [];

  for (let i = 0; i < 12; i++) {
    const month = new Date(today.getFullYear(), today.getMonth() - 11 + i);
    names.push(month.toLocaleDateString(i18n.language, { month: "short" }).slice(0, 3));
    theyOwe.push(sumMonth(debts, month, "they_owe_me"));
    iOwe.push(sumMonth(debts, month, "i_owe_them"));
  }

  const difference = theyOwe.map((sum, i) => sum - iOwe[i]);

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <Card className="overview-main">
        <p className="text-slate-500">{t("Чистый итог")}</p>
        <p className="big-amount"><CountUp value={summary.outstanding.net_balance} /> <small className="text-lg font-normal text-slate-500">TJS</small></p>

        <div className="overview-sums">
          <p className="text-slate-500">{t("Мне должны")} <b className="font-semibold text-green-600"><CountUp value={summary.outstanding.they_owe_me} /></b></p>
          <p className="text-slate-500">{t("Я должен")} <b className="font-semibold text-red-500"><CountUp value={summary.outstanding.i_owe_them} /></b></p>
        </div>

        <p className="overview-caption">{t("Разница новых долгов по месяцам")}</p>
        <div className="mt-2 text-accent"><LineChart sums={difference} height="h-36" /></div>
        <div className="overview-months">
          {names.map((name) => <span key={name}>{name}</span>)}
        </div>
      </Card>

      <div className="overview-side">
        <Trend title={t("Мне должны за месяц")} sums={theyOwe} color="text-green-600" />
        <Trend title={t("Я должен за месяц")} sums={iOwe} color="text-red-500" />
      </div>
    </div>
  );
}
