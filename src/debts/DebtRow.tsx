import type { CSSProperties } from "react";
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

  let status = isOwedToMe ? "Мне должны" : "Я должен";
  let statusClass = isOwedToMe ? "status status--plus" : "status status--minus";
  let dateClass = "debt-date";
  if (debt.status === "paid") {
    status = "Оплачен";
    statusClass = "status status--paid";
  } else if (isLate(debt.due_date)) {
    status = "Просрочен";
    statusClass = "status status--late";
    dateClass = "debt-date debt-date--late";
  }

  return (
    <div className="row">
      <Link to={"/debts/" + debt.id} className="row-with-icon">
        <div style={{ "--percent": percent + "%" } as CSSProperties} title={t("Осталось") + " " + showMoney(debt.left)} className={isOwedToMe ? "debt-circle debt-circle--plus" : "debt-circle debt-circle--minus"}>
          <p className="debt-percent">{percent}%</p>
        </div>
        <div className="min-w-0">
          <p className="truncate font-medium">{debt.contact_name}</p>
          <p className="truncate text-sm text-slate-500">{showDate(debt.created_at)} {debt.description}</p>
        </div>
      </Link>
      <p className={isOwedToMe ? "debt-amount debt-amount--plus" : "debt-amount debt-amount--minus"}>{sign}{showNumber(debt.amount)} <small>TJS</small></p>
      <p className={dateClass}>{showDate(debt.due_date)}</p>
      <div className="debt-actions">
        <span className={statusClass}>{t(status)}</span>
        <DebtMenu debt={debt} />
      </div>
    </div>
  );
}
