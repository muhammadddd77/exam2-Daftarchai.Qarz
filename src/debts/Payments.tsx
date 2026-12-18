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
        <p key={payment.id} className="flex justify-between gap-3">
          {showDate(payment.paid_at)}
          <span className="min-w-0 flex-1 truncate text-slate-500">{payment.note}</span>
          <b>{showMoney(payment.amount)}</b>
        </p>
      ))}
    </div>
  );
}
