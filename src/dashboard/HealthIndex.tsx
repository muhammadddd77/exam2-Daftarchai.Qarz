import { CircleCheck, Clock } from "lucide-react";
import { useTranslation } from "react-i18next";
import { getPercent, isLate } from "../lib/format";
import type { Debt } from "../types";
import GaugeChart from "../design/charts/GaugeChart";
import Card from "../design/components/Card";

export default function HealthIndex({ debts }: { debts: Debt[] }) {
  const { t } = useTranslation();
  const late = debts.filter((debt) => isLate(debt.due_date)).length;

  let percent = 100;
  if (debts.length > 0) percent = Math.round(getPercent(debts.length - late, debts.length));

  return (
    <Card className="flex flex-col">
      <h2 className="subtitle">{t("Индекс здоровья")}</h2>
      <div className="my-auto">
        <GaugeChart percent={percent} text={t("Без просрочки")} color="stroke-accent" background="stroke-slate-300" />
      </div>
      <div className="line"><CircleCheck className="text-green-600" /> <p>{t("Без просрочки")}</p> <b>{debts.length - late}</b></div>
      <div className="line"><Clock className="text-accent" /> <p>{t("Просрочено")}</p> <b>{late}</b></div>
    </Card>
  );
}
