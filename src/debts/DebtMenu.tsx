import { useState } from "react";
import { CircleCheck, SquarePen } from "lucide-react";
import { useTranslation } from "react-i18next";
import Actions from "../layout/Actions";
import type { Debt } from "../types";
import CloseDebt from "./CloseDebt";
import DebtForm from "./DebtForm";

export default function DebtMenu({ debt }: { debt: Debt }) {
  const { t } = useTranslation();
  const [edit, setEdit] = useState(false);
  const [close, setClose] = useState(false);

  return (
    <>
      <Actions>
        <button onClick={() => setEdit(true)}><SquarePen /> {t("Редактировать")}</button>
        {debt.status !== "paid" && <button onClick={() => setClose(true)} className="text-green-600"><CircleCheck /> {t("Отметить как закрытый")}</button>}
      </Actions>

      {edit && <DebtForm debt={debt} onClose={() => setEdit(false)} />}
      {close && <CloseDebt id={debt.id} onClose={() => setClose(false)} />}
    </>
  );
}
