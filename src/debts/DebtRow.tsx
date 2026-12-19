import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { isLate, showDate, showMoney, showNumber } from "../lib/format";
import type { Debt } from "../types";
import DebtMenu from "./DebtMenu";

export default function DebtRow({ debt }: { debt: Debt }) {
  const { t } = useTranslation();
  const percent = Math.round((debt.left / debt.amount) * 100);

  const isOwedToMe = debt.direction === "they_owe_me";
  const sign = isOwedToMe ? "+" : "−";
  const amountColor = isOwedToMe ? "text-green-600" : "text-red-500";
  const circleColor = isOwedToMe ? "var(--color-green-600)" : "var(--color-red-500)";
  const circle = "conic-gradient(" + circleColor + " " + percent + "%, var(--color-slate-200) 0)";

  let status = isOwedToMe ? "Мне должны" : "Я должен";
  let statusColor = isOwedToMe ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600";
  let dateColor = "text-slate-500";
  if (debt.status === "paid") {
    status = "Оплачен";
    statusColor = "bg-slate-100 text-slate-600";
  } else if (isLate(debt.due_date)) {
    status = "Просрочен";
    statusColor = "bg-amber-100 text-amber-700";
    dateColor = "font-medium text-amber-700";
  }

  return (
    <div className="row">
      <Link to={"/debts/" + debt.id} className="flex min-w-0 items-center gap-3">
        <div style={{ background: circle }} title={t("Осталось") + " " + showMoney(debt.left)} className="grid size-11 shrink-0 place-items-center rounded-full">
          <p className="grid size-9.5 place-items-center rounded-full bg-card text-[11px] font-medium">{percent}%</p>
        </div>
        <div className="min-w-0">
          <p className="truncate font-medium">{debt.contact_name}</p>
          <p className="truncate text-sm text-slate-500">{showDate(debt.created_at)} {debt.description}</p>
        </div>
      </Link>
      <p className={"text-right font-semibold md:text-left " + amountColor}>{sign}{showNumber(debt.amount)} <small>TJS</small></p>
      <p className={dateColor}>{showDate(debt.due_date)}</p>
      <div className="flex items-center justify-end gap-1 md:justify-between">
        <span className={"rounded-full px-2.5 py-0.5 text-sm whitespace-nowrap " + statusColor}>{t(status)}</span>
        <DebtMenu debt={debt} />
      </div>
    </div>
  );
}
