import { Link } from "react-router";
import DebtMenu from "../debts/DebtMenu";
import { showDate, showMoney } from "../lib/format";
import type { Debt } from "../types";

export default function ArchiveRow({ debt }: { debt: Debt }) {
  const percent = Math.round(((debt.amount - debt.left) / debt.amount) * 100);

  let amountColor = "text-red-500";
  if (debt.direction === "they_owe_me") amountColor = "text-green-600";

  return (
    <div className="row">
      <Link to={"/debts/" + debt.id} className="flex min-w-0 items-center gap-3">
        <p className="avatar">{debt.contact_name[0]}</p>
        <div className="min-w-0">
          <p className="truncate font-medium">{debt.contact_name}</p>
          <p className="text-sm text-slate-500">{showDate(debt.created_at)}</p>
        </div>
      </Link>
      <p className={"text-right font-semibold md:text-left " + amountColor}>{showMoney(debt.amount)}</p>
      <div className="flex items-center gap-2">
        <p className="h-2 flex-1 rounded-full bg-slate-200"><span style={{ width: percent + "%" }} className="block h-2 rounded-full bg-green-600"></span></p>
        <p className="text-sm">{percent}%</p>
      </div>
      <div className="flex min-w-0 items-center justify-end gap-2 md:justify-between">
        <p className="truncate">{debt.description || "—"}</p>
        <DebtMenu debt={debt} />
      </div>
    </div>
  );
}
