import { useTranslation } from "react-i18next";
import { showDate, showMoney } from "../lib/format";
import type { Payment } from "../types";
import PaymentForm from "./PaymentForm";

export default function Payments({ id, payments, left }: { id: string; payments: Payment[]; left: number }) {
  const { t } = useTranslation();

  return (
    <div className="card grid gap-4">
      <h2 className="subtitle">{t("Платежи")}</h2>
      {left > 0 && <PaymentForm id={id} left={left} />}

      {payments.length === 0 && <p>{t("Платежей пока нет")}</p>}
      {payments.map((payment) => (
        <p key={payment.id} className="flex justify-between">
          {showDate(payment.paid_at)} <b>{showMoney(payment.amount)}</b>
        </p>
      ))}
    </div>
  );
}
