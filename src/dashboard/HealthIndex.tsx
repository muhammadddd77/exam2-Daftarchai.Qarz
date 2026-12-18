import { useTranslation } from "react-i18next";
import { isLate } from "../lib/format";
import type { Debt } from "../types";
import Circle from "./Circle";

export default function HealthIndex({ debts }: { debts: Debt[] }) {
  const { t } = useTranslation();
  const late = debts.filter((debt) => isLate(debt.due_date));

  let percent = 100;
  if (debts.length > 0) percent = Math.round(((debts.length - late.length) / debts.length) * 100);

  return (
    <div className="card">
      <h2 className="subtitle">{t("Индекс здоровья")}</h2>
      <Circle percent={percent} color="stroke-accent" background="stroke-slate-200" />
      <p className="text-center text-sm text-slate-500">{t("Долги без просрочки")}</p>
    </div>
  );
}
