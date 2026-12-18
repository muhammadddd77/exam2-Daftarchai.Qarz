import { EllipsisVertical } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { isLate, showDate, showMoney, showNumber } from "../lib/format";
import type { Debt } from "../types";

export default function DebtRow({ debt }: { debt: Debt }) {
  const { t } = useTranslation();
  const percent = Math.round((debt.left / debt.amount) * 100);

  let sign = "+";
  let amountColor = "text-green-600";
  let circleColor = "#16a34a";
  let status = "Мне должны";
  let statusColor = "bg-green-100 text-green-700";
  let dateColor = "text-slate-500";

  if (debt.direction === "i_owe_them") {
    sign = "−";
    amountColor = "text-red-500";
    circleColor = "#ef4444";
    status = "Я должен";
    statusColor = "bg-red-100 text-red-600";
  }
  if (isLate(debt.due_date)) {
    status = "Просрочен";
    statusColor = "bg-amber-100 text-amber-700";
    dateColor = "font-medium text-amber-700";
  }
  if (debt.status === "paid") {
    status = "Оплачен";
    statusColor = "bg-slate-100 text-slate-600";
    dateColor = "text-slate-500";
  }

  const circle = "conic-gradient(" + circleColor + " " + percent + "%, var(--color-slate-200) 0)";

  return (
    <Link to={"/debts/" + debt.id} className="row debt-row">
      <div className="flex min-w-0 items-center gap-3">
        <div style={{ background: circle }} title={t("Осталось") + " " + showMoney(debt.left)} className="grid size-13 shrink-0 place-items-center rounded-full">
          <p className="grid size-11 place-items-center rounded-full bg-card text-xs font-semibold">{percent}%</p>
        </div>
        <div className="min-w-0">
          <p className="truncate font-medium">{debt.contact_name}</p>
          <p className="truncate text-sm text-slate-500">{showDate(debt.created_at)} {debt.description}</p>
        </div>
      </div>
      <p className={"text-right font-semibold md:text-left " + amountColor}>{sign}{showNumber(debt.amount)} <small>TJS</small></p>
      <p className={dateColor}>{showDate(debt.due_date)}</p>
      <p className="text-right md:text-left"><span className={"rounded-full px-3 py-1 text-sm font-medium whitespace-nowrap " + statusColor}>{t(status)}</span></p>
      <EllipsisVertical className="hidden text-accent md:block" />
    </Link>
  );
}