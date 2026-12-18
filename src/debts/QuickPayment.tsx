import { useState } from "react";
import { useTranslation } from "react-i18next";
import { showMoney } from "../lib/format";
import type { Debt } from "../types";
import IncreaseForm from "./IncreaseForm";
import PaymentForm from "./PaymentForm";

export default function QuickPayment({ debts, onClose }: { debts: Debt[]; onClose: () => void }) {
  const { t } = useTranslation();
  const [tab, setTab] = useState("payment");
  const [id, setId] = useState("");
  const debt = debts.find((item) => item.id === id);

  return (
    <div className="modal">
      <div className="modal-form">
        <h2 className="title">{t("Быстрый платёж")}</h2>

        <div className="grid grid-cols-2 gap-2">
          <button onClick={() => setTab("payment")} className={tab === "payment" ? "tab active" : "tab"}>{t("Платёж")}</button>
          <button onClick={() => setTab("increase")} className={tab === "increase" ? "tab active" : "tab"}>{t("Увеличение")}</button>
        </div>

        <select value={id} onChange={(e) => setId(e.target.value)} title={t("Долг")}>
          <option value="">{t("Выберите долг")}</option>
          {debts.map((item) => <option key={item.id} value={item.id}>{item.contact_name}, {showMoney(item.left)}</option>)}
        </select>

        {debt && tab === "payment" && <PaymentForm key={id} id={id} left={debt.left} onSave={onClose} />}
        {debt && tab === "increase" && <IncreaseForm key={id} debt={debt} onSave={onClose} />}
        <button onClick={onClose} className="button white">{t("Отмена")}</button>
      </div>
    </div>
  );
}
