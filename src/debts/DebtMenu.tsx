import { useState } from "react";
import { CircleCheck, HandCoins, SquarePen } from "lucide-react";
import { useTranslation } from "react-i18next";
import Modal from "../design/components/Modal";
import Actions from "../layout/Actions";
import type { Debt } from "../types";
import CloseDebt from "./CloseDebt";
import DebtForm from "./DebtForm";
import PaymentForm from "./PaymentForm";

export default function DebtMenu({ debt }: { debt: Debt }) {
  const { t } = useTranslation();
  const [edit, setEdit] = useState(false);
  const [close, setClose] = useState(false);
  const [pay, setPay] = useState(false);

  return (
    <>
      {debt.status !== "paid" && (
        <button onClick={() => setPay(true)} title={t("Платёж")} aria-label={t("Платёж")} className="icon-button"><HandCoins /></button>
      )}
      <Actions>
        <button onClick={() => setEdit(true)}><SquarePen /> {t("Редактировать")}</button>
        {debt.status !== "paid" && <button onClick={() => setClose(true)} className="text-green-600"><CircleCheck /> {t("Отметить как закрытый")}</button>}
      </Actions>

      {pay && (
        <Modal title={t("Платёж")} onClose={() => setPay(false)}>
          <PaymentForm id={debt.id} left={debt.left} onSave={() => setPay(false)} />
        </Modal>
      )}
      {edit && <DebtForm debt={debt} onClose={() => setEdit(false)} />}
      {close && <CloseDebt id={debt.id} onClose={() => setClose(false)} />}
    </>
  );
}
