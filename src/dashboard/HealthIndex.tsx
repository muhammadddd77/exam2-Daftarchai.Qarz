import { CircleCheck, Clock } from "lucide-react";
import { useTranslation } from "react-i18next";
import { isLate } from "../lib/format";
import type { Debt } from "../types";
import Gauge from "./Gauge";

export default function HealthIndex({ debts }: { debts: Debt[] }) {
  const { t } = useTranslation();
  const late = debts.filter((debt) => isLate(debt.due_date)).length;

  let percent = 100;
  if (debts.length > 0) percent = Math.round(((debts.length - late) / debts.length) * 100);

  return (
    <div className="card flex flex-col">
      <h2 className="subtitle">{t("Индекс здоровья")}</h2>
      <div className="my-auto">
        <Gauge percent={percent} text={t("Без просрочки")} color="stroke-accent" background="stroke-slate-300" />
      </div>
      <div className="line"><CircleCheck className="text-green-600" /> <p>{t("Без просрочки")}</p> <b>{debts.length - late}</b></div>
      <div className="line"><Clock className="text-accent" /> <p>{t("Просрочено")}</p> <b>{late}</b></div>
    </div>
  );
}
