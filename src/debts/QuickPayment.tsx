import { useState } from "react";
import { useTranslation } from "react-i18next";
import { showMoney } from "../lib/format";
import type { Debt } from "../types";
import PaymentForm from "./PaymentForm";

export default function QuickPayment({ debts, onClose }: { debts: Debt[]; onClose: () => void }) {
  const { t } = useTranslation();
  const [id, setId] = useState("");
  const debt = debts.find((item) => item.id === id);

  return (
    <div className="modal">
      <div className="modal-form">
        <h2 className="title">{t("Быстрый платёж")}</h2>
        <select value={id} onChange={(e) => setId(e.target.value)} title={t("Долг")}>
          <option value="">{t("Выберите долг")}</option>
          {debts.map((item) => (
            <option key={item.id} value={item.id}>
              {item.contact_name}, {showMoney(item.left)} ({t(item.direction === "they_owe_me" ? "Мне должны" : "Я должен")})
            </option>
          ))}
        </select>

        {debt && <PaymentForm key={id} id={id} left={debt.left} onSave={onClose} />}
        <button onClick={onClose}>{t("Отмена")}</button>
      </div>
    </div>
  );
}
