import { useState } from "react";
import { CircleCheck, EllipsisVertical, SquarePen } from "lucide-react";
import { useTranslation } from "react-i18next";
import type { Debt } from "../types";
import CloseDebt from "./CloseDebt";
import DebtForm from "./DebtForm";

export default function DebtMenu({ debt }: { debt: Debt }) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [edit, setEdit] = useState(false);
  const [close, setClose] = useState(false);

  return (
    <div className="relative">
      <button onClick={() => setOpen(true)} title={t("Действия")} className="icon-button text-accent"><EllipsisVertical /></button>

      {open && (
        <div onClick={() => setOpen(false)}>
          <div className="fixed inset-0 z-20"></div>
          <div className="debt-menu">
            <button onClick={() => setEdit(true)} className="flex gap-3"><SquarePen /> {t("Редактировать")}</button>
            {debt.status !== "paid" && <button onClick={() => setClose(true)} className="flex gap-3 text-green-600"><CircleCheck /> {t("Отметить как закрытый")}</button>}
          </div>
        </div>
      )}

      {edit && <DebtForm debt={debt} onClose={() => setEdit(false)} />}
      {close && <CloseDebt id={debt.id} onClose={() => setClose(false)} />}
    </div>
  );
}
