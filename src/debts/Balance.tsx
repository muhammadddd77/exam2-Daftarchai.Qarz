import { ArrowDownLeft, ArrowUpRight } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { getSummary } from "../api/debts";
import CountUp from "../layout/CountUp";
import type { Debt, Summary } from "../types";
import DonutChart from "../design/charts/DonutChart";

export default function Balance({ debts }: { debts: Debt[] }) {
  const { t } = useTranslation();
  const { data } = useQuery<Summary>({ queryKey: ["summary"], queryFn: getSummary });
  if (!data) return null;

  const theyOwe = debts.filter((debt) => debt.direction === "they_owe_me");
  const iOwe = debts.filter((debt) => debt.direction === "i_owe_them");

  return (
    <>
      <div className="pb-1">
        <p className="text-slate-500">{t("Чистый итог")}</p>
        <p className="big-amount"><CountUp value={data.outstanding.net_balance} /> <small className="big-amount-unit">TJS</small></p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <DonutChart debts={theyOwe} title={t("Мне должны")} empty={t("Вам никто не должен")} icon={<ArrowDownLeft className="text-green-600" />} color="color-plus" />
        <DonutChart debts={iOwe} title={t("Я должен")} empty={t("Вы никому не должны")} icon={<ArrowUpRight className="text-red-500" />} color="color-minus" />
      </div>
    </>
  );
}
