import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { getPayments } from "../api/debts";
import { showDate, showMoney } from "../lib/format";
import type { Debt, Payment } from "../types";
import PaymentForm from "./PaymentForm";
import Card from "../design/components/Card";

export default function Payments({ debt }: { debt: Debt }) {
  const { t } = useTranslation();
  const { data: payments } = useQuery<Payment[]>({ queryKey: ["payments", debt.id], queryFn: () => getPayments(debt.id) });

  return (
    <Card className="grid gap-4">
      <h2 className="subtitle">{t("Платежи")}</h2>
      {debt.left > 0 && <PaymentForm id={debt.id} left={debt.left} />}

      {payments?.length === 0 && <p>{t("Платежей пока нет")}</p>}
      {payments?.map((payment) => (
        <p key={payment.id} className="flex justify-between gap-3">
          {showDate(payment.paid_at)}
          <span className="min-w-0 flex-1 truncate text-slate-500">{payment.note}</span>
          <b>{showMoney(payment.amount)}</b>
        </p>
      ))}
    </Card>
  );
}
