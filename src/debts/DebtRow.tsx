import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { isLate, showDate, showMoney } from "../lib/format";
import type { Debt } from "../types";

export default function DebtRow({ debt }: { debt: Debt }) {
  const { t } = useTranslation();
  const theyOwe = debt.direction === "they_owe_me";
  const percent = Math.round((debt.left / debt.amount) * 100);
  const circle = "conic-gradient(" + (theyOwe ? "#16a34a" : "#ef4444") + " " + percent + "%, var(--color-slate-200) 0)";

  let status = theyOwe ? "Мне должны" : "Я должен";
  let color = theyOwe ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600";

  if (isLate(debt.due_date)) {
    status = "Просрочен";
    color = "bg-amber-100 text-amber-700";
  }
  if (debt.status === "paid") {
    status = "Оплачен";
    color = "bg-slate-100 text-slate-600";
  }

  return (
    <Link to={"/debts/" + debt.id} className="row">
      <div className="flex min-w-0 items-center gap-3">
        <div style={{ background: circle }} title={t("Осталось") + " " + showMoney(debt.left)} className="grid size-13 shrink-0 place-items-center rounded-full">
          <p className="grid size-11 place-items-center rounded-full bg-card text-xs font-semibold">{percent}%</p>
        </div>
        <div className="min-w-0">
          <p className="truncate font-medium">{debt.contact_name}</p>
          <p className="truncate text-sm text-slate-500">{showDate(debt.created_at)} {debt.description}</p>
        </div>
      </div>
      <p className={"text-right font-semibold md:text-left " + (theyOwe ? "text-green-600" : "text-red-500")}>
        {theyOwe ? "+" : "−"}{showMoney(debt.amount)}
      </p>
      <p className="text-slate-500">{showDate(debt.due_date)}</p>
      <p className="text-right md:text-left"><span className={"rounded-full px-3 py-1 text-sm font-medium whitespace-nowrap " + color}>{t(status)}</span></p>
    </Link>
  );
}
