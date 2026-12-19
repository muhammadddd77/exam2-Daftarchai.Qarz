import { ReceiptText } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { getLastPayments } from "../api/debts";
import { showDate, showMoney } from "../lib/format";
import type { LastPayment } from "../types";
import EmptyState from "../design/components/EmptyState";
import Card from "../design/components/Card";
import Avatar from "../design/components/Avatar";

export default function LastPayments() {
  const { t } = useTranslation();
  const { data: payments, isError } = useQuery<LastPayment[]>({ queryKey: ["lastPayments"], queryFn: getLastPayments });

  return (
    <Card className="sm:col-span-2">
      <h2 className="subtitle">{t("Последние платежи")}</h2>
      {isError && <p className="error">{t("Нет связи с сервером")}</p>}
      {payments?.length === 0 && <EmptyState icon={ReceiptText} text={t("Нет последних платежей")} />}
      {payments?.map((payment) => (
        <Link key={payment.id} to={"/debts/" + payment.debt.id} className="mt-4 flex items-center gap-3">
          <Avatar name={payment.debt.contact_name} light />
          <div className="min-w-0 flex-1">
            <p className="truncate font-medium">{payment.debt.contact_name}</p>
            <p className="truncate text-sm text-slate-500">{showDate(payment.paid_at)} {payment.note}</p>
          </div>
          <b className={payment.debt.direction === "they_owe_me" ? "text-green-600" : "text-red-500"}>{showMoney(payment.amount)}</b>
        </Link>
      ))}
    </Card>
  );
}
