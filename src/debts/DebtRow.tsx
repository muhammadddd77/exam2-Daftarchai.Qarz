import type { CSSProperties } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { isLate, showDate, showMoney, showNumber } from "../lib/format";
import type { Debt } from "../types";
import DebtMenu from "./DebtMenu";

export default function DebtRow({ debt }: { debt: Debt }) {
  const { t } = useTranslation();
  const percent = Math.round((debt.left / debt.amount) * 100);

  let sign = "−";
  let color = "minus";
  let status = "Я должен";
  if (debt.direction === "they_owe_me") {
    sign = "+";
    color = "plus";
    status = "Мне должны";
  }

  let statusColor = color;
  let dateClass = "debt-date";
  let rowClass = "row";
  if (debt.status === "paid") {
    status = "Оплачен";
    statusColor = "paid";
  } else if (isLate(debt.due_date)) {
    status = "Просрочен";
    statusColor = "late";
    dateClass = "debt-date debt-date--late";
    rowClass = "row row--late";
  }

  return (
    <div className={rowClass}>
      <Link to={"/debts/" + debt.id} className="row-with-icon">
        <div style={{ "--percent": percent + "%" } as CSSProperties} title={t("Осталось") + " " + showMoney(debt.left)} className={"debt-circle debt-circle--" + color}>
          <p className="debt-percent">{percent}%</p>
        </div>
        <div className="min-w-0">
          <p className="truncate font-medium">{debt.contact_name}</p>
          <p className="truncate text-sm text-slate-500">{showDate(debt.created_at)} {debt.description}</p>
        </div>
      </Link>
      <p className={"debt-amount debt-amount--" + color}>{sign}{showNumber(debt.amount)} <small>TJS</small></p>
      <p className={dateClass}>{showDate(debt.due_date)}</p>
      <div className="debt-actions">
        <span className={"status status--" + statusColor}>{t(status)}</span>
        <DebtMenu debt={debt} />
      </div>
    </div>
  );
}
